/* Standalone, accessible truss FEM editor and SVG result viewer. UI stays separate from FEM kernel. */
(() => {
  'use strict';
  const fem = window.ProMathTrussFEM;
  if (!fem) return;
  const $ = id => document.getElementById(id);
  const SVG = 'http://www.w3.org/2000/svg';
  let latest = null, latestModel = null;
  // Latest file selection wins even when an earlier byte read resolves later.
  let importRequest = 0;
  let importPending = false;
  let importCancelledNotice = false;
  const IMPORT_CANCELLED_STATUS = 'Pending import cancelled because the model was edited.';
  const fmt = (x, digits=5) => Number(x).toPrecision(digits).replace(/(\.\d*?)0+(e|$)/,'$1$2').replace(/\.(e|$)/,'$1');
  const fmtEulerRange = (value, range) => value !== null ? fmt(value) :
    range === 'overflow' ? '> max' : range === 'underflow' ? '< min' : '—';
  const fmtEulerPercent = (value, range) => {
    if (value === null) return fmtEulerRange(null, range);
    const percent = value * 100;
    return Number.isFinite(percent) ? fmt(percent) + '%' : '> max';
  };
  // Preserve the exact binary64 diagnostic value, including negative zero, for browser integrations.
  const roundTripNumber = value => Object.is(value,-0) ? '-0' : String(value);
  // Publish exact, machine-readable section properties alongside the rounded UI summary.
  const SECTION_RESULT_METRIC_ATTRIBUTES = Object.freeze([
    ["data-section-area-mm2", "area"],
    ["data-section-second-moment-x-mm4", "secondMoment"],
    ["data-section-second-moment-y-mm4", "secondMomentPerpendicular"],
    ["data-section-polar-second-moment-mm4", "polarSecondMoment"],
    ["data-section-polar-radius-of-gyration-mm", "polarRadiusOfGyration"],
    ["data-section-radius-of-gyration-x-mm", "radiusOfGyrationX"],
    ["data-section-radius-of-gyration-y-mm", "radiusOfGyrationY"],
    ["data-section-modulus-x-mm3", "sectionModulusX"],
    ["data-section-modulus-y-mm3", "sectionModulusY"],
    ["data-section-extreme-fiber-distance-about-x-positive-mm", "extremeFiberDistanceAboutXPositive"],
    ["data-section-extreme-fiber-distance-about-x-negative-mm", "extremeFiberDistanceAboutXNegative"],
    ["data-section-extreme-fiber-distance-about-y-positive-mm", "extremeFiberDistanceAboutYPositive"],
    ["data-section-extreme-fiber-distance-about-y-negative-mm", "extremeFiberDistanceAboutYNegative"],
    ["data-section-modulus-x-positive-mm3", "sectionModulusXPositive"],
    ["data-section-modulus-x-negative-mm3", "sectionModulusXNegative"],
    ["data-section-modulus-y-positive-mm3", "sectionModulusYPositive"],
    ["data-section-modulus-y-negative-mm3", "sectionModulusYNegative"],
    ["data-section-product-of-inertia-xy-mm4", "productOfInertia"],
    ["data-section-principal-moment-major-mm4", "principalMomentMajor"],
    ["data-section-principal-moment-minor-mm4", "principalMomentMinor"],
    ["data-section-principal-axis-angle-degrees", "principalAxisAngleDegrees"],
    ["data-section-principal-axis-direction-x", "principalAxisDirection.x"],
    ["data-section-principal-axis-direction-y", "principalAxisDirection.y"],
    ["data-section-principal-minor-axis-direction-x", "principalMinorAxisDirection.x"],
    ["data-section-principal-minor-axis-direction-y", "principalMinorAxisDirection.y"],
    ["data-section-principal-radius-of-gyration-major-mm", "principalRadiusOfGyrationMajor"],
    ["data-section-principal-radius-of-gyration-minor-mm", "principalRadiusOfGyrationMinor"],
    ["data-section-principal-extreme-fiber-distance-major-positive-mm", "principalExtremeFiberDistanceMajorPositive"],
    ["data-section-principal-extreme-fiber-distance-major-negative-mm", "principalExtremeFiberDistanceMajorNegative"],
    ["data-section-principal-extreme-fiber-distance-minor-positive-mm", "principalExtremeFiberDistanceMinorPositive"],
    ["data-section-principal-extreme-fiber-distance-minor-negative-mm", "principalExtremeFiberDistanceMinorNegative"],
    ["data-section-principal-section-modulus-major-positive-mm3", "principalSectionModulusMajorPositive"],
    ["data-section-principal-section-modulus-major-negative-mm3", "principalSectionModulusMajorNegative"],
    ["data-section-principal-section-modulus-minor-positive-mm3", "principalSectionModulusMinorPositive"],
    ["data-section-principal-section-modulus-minor-negative-mm3", "principalSectionModulusMinorNegative"],
  ].map(([attribute, property]) => Object.freeze([attribute, property])));
  const fmtAngle = x => Number(x).toFixed(3);
  // Keep whole-number section properties readable; retain compact precision for fractional values.
  const fmtSectionMoment = value => Number.isSafeInteger(value) ? String(value) : fmt(value,4);
  function status(message, error=false, busy=false) {
    if(message===IMPORT_CANCELLED_STATUS) importCancelledNotice=true;
    else if(importCancelledNotice && typeof message==='string' && message.startsWith('Preview ready')) message=IMPORT_CANCELLED_STATUS;
    else if(importCancelledNotice && typeof message==='string' && message.startsWith('Preview unavailable:')) message+=' · '+IMPORT_CANCELLED_STATUS;
    else importCancelledNotice=false;
    const target = $('status');
    target.textContent = message;
    target.classList.toggle('error', error);
    target.setAttribute('aria-busy', String(busy));
  }
  const el = (tag, text, attrs={}) => {
    const node = document.createElement(tag);
    if (text !== null) node.textContent = String(text);
    Object.entries(attrs).forEach(([key,val])=>node.setAttribute(key,String(val)));
    return node;
  };
  function rowInput(row,key,type='text') {
    const td = el('td',null), input = el('input',null,{'aria-label':key, 'data-field':key});
    input.type = type;
    if (type==='checkbox') input.checked = Boolean(row[key]);
    else { input.value = row[key] ?? ''; if(type==='number') {input.step='any'; input.inputMode='decimal';} }
    td.append(input);return td;
  }
  function appendRow(kind, row) {
    const tbody = $(kind), tr = el('tr',null);
    const fields = kind === 'nodes' ? ['id','x','y','fixX','fixY','fx','fy'] : ['id','a','b','E','area','density','I','K'];
    fields.forEach(key=>tr.append(rowInput(row,key,['fixX','fixY'].includes(key)?'checkbox':(['id','a','b'].includes(key)?'text':'number'))));
    const td=el('td',null), btn=el('button','×',{'type':'button','class':'remove','aria-label':'Remove '+kind.slice(0,-1)+' '+(row.id||'row')});
    btn.addEventListener('click',()=>{tr.remove(); if(kind==='members')syncSectionMembers(); invalidate();});td.append(btn);tr.append(td);tbody.append(tr);
  }
  function renderModel(model,preserveImportRequest=null) {
    // A stale import must never mutate the active model, even if future work adds an async boundary.
    if(preserveImportRequest!==null&&!isCurrentImport(preserveImportRequest))return false;
    clearSectionResult();
    $('nodes').replaceChildren();$('members').replaceChildren();
    model.nodes.forEach(node=>appendRow('nodes',node));
    model.members.forEach(m=>appendRow('members',m));
    syncSectionMembers();
    invalidate(preserveImportRequest);
    return true;
  }
  function readRows(kind) {
    return Array.from($(kind).querySelectorAll('tr')).map(tr=>{
      const record={};
      tr.querySelectorAll('input').forEach(input=>{record[input.dataset.field] = input.type==='checkbox' ? input.checked : input.value;});
      return record;
    });
  }
  function readModel() {return {nodes:readRows('nodes'),members:readRows('members')};}
  function clearSectionResult() {
    const result=$('section-result');
    result.textContent='';
    ['data-section-shape','data-section-centroid-x-mm','data-section-centroid-y-mm',
      ...SECTION_RESULT_METRIC_ATTRIBUTES.map(([attribute])=>attribute)]
      .forEach(name=>result.removeAttribute(name));
  }
  function setSectionResultMetricAttributes(result, properties) {
    SECTION_RESULT_METRIC_ATTRIBUTES.forEach(([attribute, property]) => {
      const value=property.split('.').reduce((current,key)=>current?.[key],properties);
      if(typeof value==='number'&&Number.isFinite(value)) result.setAttribute(attribute,roundTripNumber(value));
      else result.removeAttribute(attribute);
    });
  }
  function syncSectionMembers() {
    const select=$('section-member'), previous=select.value;
    const ids=readRows('members').map(member=>String(member.id??'').trim()).filter(Boolean);
    select.replaceChildren(...ids.map(id=>el('option',id,{value:id})));
    if(ids.includes(previous)) select.value=previous;
    else if(ids.length) select.value=ids[0];
    if(select.value!==previous) clearSectionResult();
  }
  function updateSectionSketch() {
    // A prior successful application is no longer evidence for edited geometry.
    clearSectionResult();
    const control=$('section-sketch-control'),svg=$('section-sketch'),caption=$('section-sketch-caption'),shape=$('section-shape').value;
    const channel=shape==='channel',iSection=shape==='i-section',composite=channel||iSection,angle=shape==='l-angle',hollowRectangle=shape==='hollow-rectangle',rectangle=shape==='rectangle'||hollowRectangle,circle=shape==='solid-circle'||shape==='hollow-circle',hollowCircle=shape==='hollow-circle';
    if(!control||(!composite&&!angle&&!rectangle&&!circle)) return;
    svg.replaceChildren();
    const titleText=composite?(channel?'Open channel cross-section preview':'I-section cross-section preview'):angle?'L-angle cross-section preview':hollowRectangle?'Hollow rectangle cross-section preview':hollowCircle?'Hollow circle cross-section preview':circle?'Solid circle cross-section preview':'Solid rectangle cross-section preview';
    const description=composite?(channel?'Dimensioned open-channel outline with the web on the left, flanges extending right, B/H/tw/tf dimensions, offset centroid and perpendicular centroidal axes.':'Dimensioned symmetric I-section outline with a centered web, equal flanges, B/H/tw/tf dimensions, centroid and perpendicular centroidal axes.')
      :angle?'Dimensioned L-angle outline with centroid and perpendicular major (I₁) and minor (I₂) principal axes.'
      :hollowRectangle?'Dimensioned hollow-rectangle outline with a centered void, B/H/bi/hi dimensions, centroid and perpendicular centroidal axes.'
      :hollowCircle?'Dimensioned concentric hollow-circle outline with outer and inner diameters, centroid and perpendicular centroidal axes.'
      :circle?'Dimensioned solid circle outline with diameter, centroid and perpendicular centroidal diameter axes.'
      :'Dimensioned solid rectangle outline with centroid and horizontal and vertical centroidal axes.';
    svg.append(svgNode('title',{id:'section-sketch-title'},titleText),svgNode('desc',{id:'section-sketch-desc'},description));
    const width=Number($('section-width').value),height=Number($('section-height').value),diameter=Number($('section-diameter').value);
    const innerDiameter=Number($('section-inner-diameter').value);
    const innerWidth=Number($('section-inner-width').value),innerHeight=Number($('section-inner-height').value);
    const webThickness=composite?Number($('section-web-thickness').value):null,flangeThickness=composite?Number($('section-flange-thickness').value):null;
    const thickness=angle?Number($('section-angle-thickness').value):null;
    const unavailable=message=>{
      // aria-labelledby references this description, so keep the SVG's accessible
      // description in sync with the live caption whenever geometry is unavailable.
      const descriptionNode=svg.querySelector('#section-sketch-desc');
      if(descriptionNode) descriptionNode.textContent=message;
      svg.append(svgNode('text',{x:180,y:126,'text-anchor':'middle','font-size':12,fill:'currentColor'},message));
      caption.textContent=message;svg.setAttribute('aria-label',message);
    };
    if(circle&&(!Number.isFinite(diameter)||!(diameter>0))){
      unavailable('Preview unavailable: enter a positive finite outer diameter D.');return;
    }
    if(hollowCircle&&(!Number.isFinite(innerDiameter)||!(innerDiameter>0)||!(innerDiameter<diameter))){
      unavailable('Preview unavailable: inner diameter Di must be positive and smaller than outer diameter Do.');return;
    }
    if(hollowRectangle&&(!Number.isFinite(innerWidth)||!Number.isFinite(innerHeight)||!(innerWidth>0)||!(innerHeight>0)||!(innerWidth<width)||!(innerHeight<height))){
      unavailable('Preview unavailable: inner width bi and inner depth hi must be positive and smaller than B and H.');return;
    }
    if(composite&&(!Number.isFinite(webThickness)||!(webThickness>0)||!(webThickness<width)||!Number.isFinite(flangeThickness)||!(flangeThickness>0)||!(2*flangeThickness<height))){
      unavailable(channel?'Preview unavailable: channel web thickness tw and flange thickness tf must be positive, with tw < B and 2·tf < H.'
        :'Preview unavailable: I-section web thickness tw and flange thickness tf must be positive, with tw < B and 2·tf < H.');return;
    }
    if(!circle&&(!Number.isFinite(width)||!Number.isFinite(height)||!(width>0)||!(height>0)||
       (angle&&(!Number.isFinite(thickness)||!(thickness>0)||!(thickness<Math.min(width,height)))))){
      unavailable(angle?'Preview unavailable: enter positive B, H and t with t smaller than B and H.'
        :'Preview unavailable: enter positive finite B and H dimensions.');return;
    }
    let properties;
    try{properties=fem.sectionProperties(shape,circle?{diameter,...(hollowCircle?{innerDiameter}:{})}:composite?{width,height,webThickness,flangeThickness}:angle?{width,height,thickness}:{width,height,...(hollowRectangle?{innerWidth,innerHeight}:{})});}
    catch(error){unavailable('Preview unavailable: '+error.message);return;}
    const scale=circle?Math.min(190/diameter,155/diameter):Math.min(190/width,155/height);
    const x=86,y=24,w=circle?diameter*scale:width*scale,h=circle?w:height*scale;
    const hollowCircleWall=hollowCircle?(diameter-innerDiameter)/2:null;
    const hollowRectangleWallX=hollowRectangle?(width-innerWidth)/2:null;
    const hollowRectangleWallY=hollowRectangle?(height-innerHeight)/2:null;
    const thinHollowCircle=hollowCircle&&hollowCircleWall*scale<2;
    const thinHollowRectangle=hollowRectangle&&Math.min(hollowRectangleWallX*scale,hollowRectangleWallY*scale)<2;
    const cx=x+properties.centroid.x*scale,cy=y+h-properties.centroid.y*scale;
    const outlineMetadata={'data-section-width-mm':circle?diameter:width,'data-section-height-mm':circle?diameter:height,'data-section-area-mm2':properties.area,'data-section-centroid-x-mm':properties.centroid.x,'data-section-centroid-y-mm':properties.centroid.y};
    const centroidMetadata={'data-centroid-x-mm':properties.centroid.x,'data-centroid-y-mm':properties.centroid.y};
    if(circle){
      const radius=w/2,innerRadius=hollowCircle?innerDiameter*scale/2:0,axisHalf=radius*(hollowCircle?0.92:0.78);
      svg.append(svgNode('circle',{cx,cy,r:radius,fill:'#b8cbe2',stroke:'#355578','stroke-width':2,'data-section-outline':hollowCircle?'hollow-circle-outer':'solid-circle',...outlineMetadata,'data-section-diameter-mm':diameter,...(hollowCircle?{'data-section-inner-diameter-mm':innerDiameter}:{})}));
      if(hollowCircle) svg.append(svgNode('circle',{cx,cy,r:innerRadius,fill:'rgba(127,127,127,.05)',stroke:'#355578','stroke-width':2,'data-section-outline':'hollow-circle-inner'}));
      svg.append(svgNode('line',{x1:cx-axisHalf,y1:cy,x2:cx+axisHalf,y2:cy,stroke:'#c47b19','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'horizontal',...centroidMetadata}));
      svg.append(svgNode('line',{x1:cx,y1:cy-axisHalf,x2:cx,y2:cy+axisHalf,stroke:'#2b7a65','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'vertical',...centroidMetadata}));
      svg.append(svgNode('text',{x:cx+radius*0.48,y:cy-6,fill:'#c47b19','font-size':10,'font-weight':'600',role:'text','aria-label':'Horizontal centroidal axis Ixx'},'Ixx'));
      svg.append(svgNode('text',{x:cx+6,y:cy-radius*0.5,fill:'#2b7a65','font-size':10,'font-weight':'600',role:'text','aria-label':'Vertical centroidal axis Iyy'},'Iyy'));
      if(thinHollowCircle) appendHollowSectionDetail(svg,'hollow-circle',hollowCircleWall);
    }else if(channel){
      const tw=webThickness*scale,tf=flangeThickness*scale;
      const path='M '+x+' '+y+' H '+(x+w)+' V '+(y+tf)+' H '+(x+tw)+' V '+(y+h-tf)+' H '+(x+w)+' V '+(y+h)+' H '+x+' Z';
      svg.append(svgNode('path',{d:path,fill:'#b8cbe2',stroke:'#355578','stroke-width':2,'data-section-outline':'channel',...outlineMetadata,'data-channel-opening':'right','data-web-thickness-mm':webThickness,'data-flange-thickness-mm':flangeThickness}));
      const padX=Math.min(8,w*0.15),padY=Math.min(8,h*0.15);
      svg.append(svgNode('line',{x1:x+padX,y1:cy,x2:x+w-padX,y2:cy,stroke:'#c47b19','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'horizontal',...centroidMetadata}));
      svg.append(svgNode('line',{x1:cx,y1:y+padY,x2:cx,y2:y+h-padY,stroke:'#2b7a65','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'vertical',...centroidMetadata}));
      svg.append(svgNode('text',{x:x+w-30,y:cy-6,fill:'#c47b19','font-size':10,'font-weight':'600',role:'text','aria-label':'Horizontal centroidal axis Ixx'},'Ixx'));
      svg.append(svgNode('text',{x:cx+5,y:y+flangeThickness*scale+13,fill:'#2b7a65','font-size':10,'font-weight':'600',role:'text','aria-label':'Vertical centroidal axis Iyy'},'Iyy'));
      if(Math.min(tw,tf)<2) appendCompositeSectionDetail(svg,'channel',webThickness,flangeThickness);
    }else if(iSection){
      const tw=webThickness*scale,tf=flangeThickness*scale,webLeft=(w-tw)/2,webRight=webLeft+tw;
      const path='M '+x+' '+y+' H '+(x+w)+' V '+(y+tf)+' H '+(x+webRight)+' V '+(y+h-tf)+' H '+(x+w)+' V '+(y+h)+' H '+x+' V '+(y+h-tf)+' H '+(x+webLeft)+' V '+(y+tf)+' H '+x+' Z';
      svg.append(svgNode('path',{d:path,fill:'#b8cbe2',stroke:'#355578','stroke-width':2,'data-section-outline':'i-section',...outlineMetadata,'data-web-thickness-mm':webThickness,'data-flange-thickness-mm':flangeThickness}));
      const padX=Math.min(8,w*0.15),padY=Math.min(8,h*0.15);
      svg.append(svgNode('line',{x1:x+padX,y1:cy,x2:x+w-padX,y2:cy,stroke:'#c47b19','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'horizontal',...centroidMetadata}));
      svg.append(svgNode('line',{x1:cx,y1:y+padY,x2:cx,y2:y+h-padY,stroke:'#2b7a65','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'vertical',...centroidMetadata}));
      svg.append(svgNode('text',{x:x+w-30,y:cy-6,fill:'#c47b19','font-size':10,'font-weight':'600',role:'text','aria-label':'Horizontal centroidal axis Ixx'},'Ixx'));
      svg.append(svgNode('text',{x:cx+5,y:y+flangeThickness*scale+13,fill:'#2b7a65','font-size':10,'font-weight':'600',role:'text','aria-label':'Vertical centroidal axis Iyy'},'Iyy'));
      if(Math.min(tw,tf)<2) appendCompositeSectionDetail(svg,'i-section',webThickness,flangeThickness);
    }else if(angle){
      const t=thickness*scale,theta=properties.principalAxisAngleDegrees*Math.PI/180,axisLength=Math.max(18,Math.min(78,Math.hypot(w,h)*0.45));
      svg.append(svgNode('path',{d:'M '+x+' '+y+' H '+(x+t)+' V '+(y+h-t)+' H '+(x+w)+' V '+(y+h)+' H '+x+' Z',fill:'#b8cbe2',stroke:'#355578','stroke-width':2,'data-section-outline':'l-angle',...outlineMetadata,'data-section-thickness-mm':thickness}));
      [
        {name:'major',label:'I₁',angle:theta,color:'#c47b19'},
        {name:'minor',label:'I₂',angle:theta+Math.PI/2,color:'#2b7a65'}
      ].forEach(axis=>{
        const x1=cx-axisLength*Math.cos(axis.angle),y1=cy+axisLength*Math.sin(axis.angle);
        const x2=cx+axisLength*Math.cos(axis.angle),y2=cy-axisLength*Math.sin(axis.angle);
        svg.append(svgNode('line',{x1,y1,x2,y2,stroke:axis.color,'stroke-width':2.2,'stroke-dasharray':'6 4','data-principal-axis':axis.name,'data-axis-angle-deg':axis.angle*180/Math.PI,'data-centroid-x-mm':properties.centroid.x,'data-centroid-y-mm':properties.centroid.y}));
        svg.append(svgNode('text',{x:x2+5,y:y2-5,fill:axis.color,'font-size':11,'font-weight':'600','data-principal-axis-label':axis.name,role:'text','aria-label':axis.name==='major'?'Major principal axis I1':'Minor principal axis I2','data-axis-angle-deg':axis.angle*180/Math.PI},axis.label));
      });
      svg.append(dimensionLabel('t',thickness,{x:x+w-62,y:y+h-t/2+4,fill:'#20364f','font-size':10,'font-weight':'600'}));
      // Keep the measured outline at true scale. When the leg is sub-pixel, add
      // a separately labelled schematic detail instead of silently exaggerating it.
      if(thickness*scale<2){
        const detailX=220,detailY=116,detailWidth=120,detailHeight=108,leg=12;
        svg.append(svgNode('rect',{x:detailX,y:detailY,width:detailWidth,height:detailHeight,fill:'none',stroke:'currentColor','stroke-dasharray':'4 3','data-section-detail-frame':'l-angle'}));
        svg.append(svgNode('path',{d:'M '+(detailX+12)+' '+(detailY+12)+' H '+(detailX+detailWidth-12)+' V '+(detailY+12+leg)+' H '+(detailX+12+leg)+' V '+(detailY+detailHeight-12)+' H '+(detailX+12)+' Z',fill:'#b8cbe2',stroke:'#355578','stroke-width':2,'data-section-detail':'l-angle','data-section-detail-thickness-mm':thickness}));
        svg.append(svgNode('text',{x:detailX+detailWidth/2,y:detailY+detailHeight-1,'text-anchor':'middle',fill:'currentColor','font-size':10,'data-section-detail-label':'l-angle'},'Leg detail — not to scale'));
      }
    }else{
      const innerW=hollowRectangle?innerWidth*scale:0,innerH=hollowRectangle?innerHeight*scale:0;
      const innerX=x+(w-innerW)/2,innerY=y+(h-innerH)/2;
      svg.append(svgNode('path',{d:'M '+x+' '+y+' H '+(x+w)+' V '+(y+h)+' H '+x+' Z',fill:'#b8cbe2',stroke:'#355578','stroke-width':2,'data-section-outline':hollowRectangle?'hollow-rectangle-outer':'rectangle',...outlineMetadata,...(hollowRectangle?{'data-section-inner-width-mm':innerWidth,'data-section-inner-height-mm':innerHeight}:{})}));
      if(hollowRectangle) svg.append(svgNode('path',{d:'M '+innerX+' '+innerY+' H '+(innerX+innerW)+' V '+(innerY+innerH)+' H '+innerX+' Z',fill:'rgba(127,127,127,.05)',stroke:'#355578','stroke-width':2,'data-section-outline':'hollow-rectangle-inner','data-inner-width-mm':innerWidth,'data-inner-height-mm':innerHeight}));
      const padX=Math.min(8,w*0.15),padY=Math.min(8,h*0.15);
      svg.append(svgNode('line',{x1:x+padX,y1:cy,x2:x+w-padX,y2:cy,stroke:'#c47b19','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'horizontal',...centroidMetadata}));
      svg.append(svgNode('line',{x1:cx,y1:y+padY,x2:cx,y2:y+h-padY,stroke:'#2b7a65','stroke-width':2,'stroke-dasharray':'6 4','data-centroid-axis':'vertical',...centroidMetadata}));
      svg.append(svgNode('text',{x:x+w-30,y:cy-6,fill:'#c47b19','font-size':10,'font-weight':'600',role:'text','aria-label':'Horizontal centroidal axis Ixx'},'Ixx'));
      svg.append(svgNode('text',{x:cx+5,y:y+12,fill:'#2b7a65','font-size':10,'font-weight':'600',role:'text','aria-label':'Vertical centroidal axis Iyy'},'Iyy'));
    }
    svg.append(svgNode('circle',{cx,cy,r:4,fill:'#b42318',stroke:'#fff','stroke-width':1.4,'data-centroid':'true','data-centroid-x-mm':properties.centroid.x,'data-centroid-y-mm':properties.centroid.y}));
    svg.append(svgNode('text',{x:cx+7,y:cy-7,fill:'#b42318','font-size':11,'font-weight':'600'},'C'));
    if(circle){
      const dimensionY=y+h+18,outerLabel=hollowCircle?'Do':'D';
      svg.append(svgNode('line',{x1:x,y1:dimensionY,x2:x+w,y2:dimensionY,stroke:'currentColor','stroke-width':1,'data-dimension':outerLabel}));
      svg.append(dimensionLabel(outerLabel,diameter,{x:cx,y:dimensionY+14,'text-anchor':'middle',fill:'currentColor','font-size':11}));
      if(hollowCircle){
        const innerX1=x+(diameter-innerDiameter)*scale/2,innerX2=x+(diameter+innerDiameter)*scale/2,innerY=dimensionY+22;
        svg.append(svgNode('line',{x1:innerX1,y1:innerY,x2:innerX2,y2:innerY,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 2','data-dimension':'Di'}));
        svg.append(dimensionLabel('Di',innerDiameter,{x:(innerX1+innerX2)/2,y:innerY+14,'text-anchor':'middle',fill:'currentColor','font-size':11}));
      }
    }else{
      const dimensionY=y+h+18,dimensionX=x-20;
      svg.append(svgNode('line',{x1:x,y1:dimensionY,x2:x+w,y2:dimensionY,stroke:'currentColor','stroke-width':1,'data-dimension':'B'}));
      svg.append(dimensionLabel('B',width,{x:x+w/2,y:dimensionY+15,'text-anchor':'middle',fill:'currentColor','font-size':11}));
      svg.append(svgNode('line',{x1:dimensionX,y1:y,x2:dimensionX,y2:y+h,stroke:'currentColor','stroke-width':1,'data-dimension':'H'}));
      svg.append(dimensionLabel('H',height,{x:dimensionX-7,y:y+h/2,transform:'rotate(-90 '+(dimensionX-7)+' '+(y+h/2)+')','text-anchor':'middle',fill:'currentColor','font-size':11}));
      if(composite){
        const tw=webThickness*scale,tf=flangeThickness*scale;
        if(channel){
          const twY=y+h-tf-Math.min(8,tf*0.4),tfX=x+tw+Math.min(20,(w-tw)*0.25);
          svg.append(svgNode('line',{x1:x,y1:twY,x2:x+tw,y2:twY,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 2','data-dimension':'tw'}));
          svg.append(dimensionLabel('tw',webThickness,{x:x+tw+5,y:twY-4,fill:'currentColor','font-size':10}));
          svg.append(svgNode('line',{x1:tfX,y1:y,x2:tfX,y2:y+tf,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 2','data-dimension':'tf'}));
          svg.append(dimensionLabel('tf',flangeThickness,{x:tfX+5,y:y+tf+11,fill:'currentColor','font-size':10}));
        }else{
          const webLeft=x+(width-webThickness)*scale/2,webRight=webLeft+tw;
          const twY=cy+Math.min(12,tf*0.55),tfX=x+w-Math.min(16,w*0.12);
          svg.append(svgNode('line',{x1:webLeft,y1:twY,x2:webRight,y2:twY,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 2','data-dimension':'tw'}));
          svg.append(dimensionLabel('tw',webThickness,{x:webRight+5,y:twY-4,fill:'currentColor','font-size':10}));
          svg.append(svgNode('line',{x1:tfX,y1:y,x2:tfX,y2:y+tf,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 2','data-dimension':'tf'}));
          svg.append(dimensionLabel('tf',flangeThickness,{x:tfX+5,y:y+tf+11,fill:'currentColor','font-size':10}));
        }
      }
      if(hollowRectangle){
        const innerW=innerWidth*scale,innerH=innerHeight*scale;
        const innerX=x+(w-innerW)/2,innerY=y+(h-innerH)/2;
        const biY=cy+Math.min(7,innerH*0.12),hiX=cx+Math.min(7,innerW*0.12);
        svg.append(svgNode('line',{x1:innerX,y1:biY,x2:innerX+innerW,y2:biY,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 2','data-dimension':'bi'}));
        svg.append(svgNode('line',{x1:hiX,y1:innerY,x2:hiX,y2:innerY+innerH,stroke:'currentColor','stroke-width':1,'stroke-dasharray':'3 2','data-dimension':'hi'}));
        svg.append(dimensionLabel('bi',innerWidth,{x:cx-40,y:dimensionY+32,'text-anchor':'middle',fill:'currentColor','font-size':10}));
        svg.append(dimensionLabel('hi',innerHeight,{x:cx+44,y:dimensionY+32,'text-anchor':'middle',fill:'currentColor','font-size':10}));
      }
      if(thinHollowRectangle) appendHollowSectionDetail(svg,'hollow-rectangle',hollowRectangleWallX,hollowRectangleWallY);
    }
    const summary=channel
      ?'Open channel B='+fmt(width,4)+' mm, H='+fmt(height,4)+' mm, tw='+fmt(webThickness,4)+' mm, tf='+fmt(flangeThickness,4)+' mm; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm; horizontal Ixx and vertical Iyy centroidal axes; web on left, flanges extend right.'+(Math.min(webThickness*scale,flangeThickness*scale)<2?' Magnified web/flange detail shown below is not to scale.':'')
      :iSection
        ?'I-section B='+fmt(width,4)+' mm, H='+fmt(height,4)+' mm, tw='+fmt(webThickness,4)+' mm, tf='+fmt(flangeThickness,4)+' mm; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm; horizontal Ixx and vertical Iyy centroidal axes; centered web and equal-width flanges.'+(Math.min(webThickness*scale,flangeThickness*scale)<2?' Magnified web/flange detail shown below is not to scale.':'')
      :circle
      ?(hollowCircle
        ?'Hollow circle Do='+fmt(diameter,4)+' mm, Di='+fmt(innerDiameter,4)+' mm; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm; horizontal and vertical centroidal diameter axes Ixx and Iyy.'+(thinHollowCircle?' Magnified wall detail shown below is not to scale.':'')
        :'Solid circle D='+fmt(diameter,4)+' mm; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm; horizontal and vertical centroidal diameter axes Ixx and Iyy.')
      :angle
        ?'L-angle B='+fmt(width,4)+' mm, H='+fmt(height,4)+' mm, t='+fmt(thickness,4)+' mm; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm; major principal axis '+fmtAngle(properties.principalAxisAngleDegrees)+'° counter-clockwise from +x; minor principal axis '+fmtAngle(properties.principalAxisAngleDegrees+90)+'° counter-clockwise from +x.'+(thickness*scale<2?' Magnified leg detail shown below is not to scale.':'')
        :hollowRectangle
          ?'Hollow rectangle B='+fmt(width,4)+' mm, H='+fmt(height,4)+' mm, bi='+fmt(innerWidth,4)+' mm, hi='+fmt(innerHeight,4)+' mm; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm; horizontal Ixx and vertical Iyy centroidal axes.'+(thinHollowRectangle?' Magnified wall detail shown below is not to scale.':'')
          :'Solid rectangle B='+fmt(width,4)+' mm, H='+fmt(height,4)+' mm; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm; horizontal Ixx and vertical Iyy centroidal axes.';
    const descriptionNode=svg.querySelector('#section-sketch-desc');
    if(descriptionNode) descriptionNode.textContent=summary;
    caption.textContent=summary;svg.setAttribute('aria-label',summary);
  }
  function updateSectionShape() {
    const shape=$('section-shape').value;
    const composite=shape==='channel'||shape==='i-section';
    const angle=shape==='l-angle';
    const sketch=shape==='rectangle'||shape==='hollow-rectangle'||angle||shape==='solid-circle'||shape==='hollow-circle'||shape==='channel'||shape==='i-section';
    const rectangle=shape==='rectangle'||shape==='hollow-rectangle'||composite||angle;
    const hollowRectangle=shape==='hollow-rectangle';
    const circle=shape==='solid-circle'||shape==='hollow-circle';
    const hollowCircle=shape==='hollow-circle';
    $('section-width-control').hidden=!rectangle;
    $('section-height-control').hidden=!rectangle;
    $('section-inner-width-control').hidden=!hollowRectangle;
    $('section-inner-height-control').hidden=!hollowRectangle;
    $('section-diameter-control').hidden=!circle;
    $('section-inner-diameter-control').hidden=!hollowCircle;
    $('section-web-thickness-control').hidden=!composite;
    $('section-flange-thickness-control').hidden=!composite;
    $('section-angle-thickness-control').hidden=!angle;
    $('section-axis-control').hidden=!rectangle;
    const axisLabel=$('section-axis-control').querySelector('label[for="section-axis"]');
    axisLabel.textContent=angle?'Inertia axis to apply':'Centroidal I to apply';
    $('section-sketch-control').hidden=!sketch;
    $('section-axis').querySelectorAll('[data-angle-axis]').forEach(option=>option.hidden=!angle);
    if(angle) $('section-axis').value='principal-major';
    else if($('section-axis').value.startsWith('principal-')) $('section-axis').value='width';
    updateSectionSketch();
  }
  function readSectionProperties() {
    const shape=$('section-shape').value;
    const composite=shape==='channel'||shape==='i-section';
    const angle=shape==='l-angle';
    const rectangle=shape==='rectangle'||shape==='hollow-rectangle'||composite||angle;
    const hollowRectangle=shape==='hollow-rectangle';
    const hollowCircle=shape==='hollow-circle';
    let dimensions;
    if(rectangle) {
      dimensions={width:$('section-width').value,height:$('section-height').value};
      if(hollowRectangle) {
        dimensions.innerWidth=$('section-inner-width').value;
        dimensions.innerHeight=$('section-inner-height').value;
      }
      if(composite) {
        dimensions.webThickness=$('section-web-thickness').value;
        dimensions.flangeThickness=$('section-flange-thickness').value;
      }
      if(angle) dimensions.thickness=$('section-angle-thickness').value;
    } else {
      dimensions={diameter:$('section-diameter').value};
      if(hollowCircle) dimensions.innerDiameter=$('section-inner-diameter').value;
    }
    return {shape,dimensions,rectangle,angle,properties:fem.sectionProperties(shape,dimensions)};
  }
  function applySectionProperties() {
    try {
      const memberId=$('section-member').value;
      const matchingRows=Array.from($('members').querySelectorAll('tr')).filter(tr=>
        tr.querySelector('input[data-field="id"]')?.value.trim()===memberId);
      if(!matchingRows.length) throw Error('Choose an existing member.');
      if(matchingRows.length!==1) throw Error('Selected member ID is ambiguous.');
      const row=matchingRows[0];
      const {shape,rectangle,angle,properties}=readSectionProperties();
      const axis=$('section-axis').value;
      const validAxes=angle
        ? ['width','depth','principal-major','principal-minor']
        : rectangle ? ['width','depth'] : null;
      if(validAxes&&!validAxes.includes(axis)) throw Error('Choose a valid section axis.');
      let appliedI=properties.secondMoment, axisName='Ixx';
      if(angle&&axis==='principal-major') {appliedI=properties.principalMomentMajor;axisName='I1 (major principal)';}
      else if(angle&&axis==='principal-minor') {appliedI=properties.principalMomentMinor;axisName='I2 (minor principal)';}
      else if(rectangle&&axis==='depth') {appliedI=properties.secondMomentPerpendicular;axisName='Iyy';}
      else if(!rectangle) axisName='I';
      // Resolve both destination controls before writing either, so a malformed row cannot
      // receive a partial section update if one field is missing from the editor.
      const areaInput=row.querySelector('input[data-field="area"]');
      const momentInput=row.querySelector('input[data-field="I"]');
      if(!areaInput||!momentInput) throw Error('Selected member row is missing area and I fields.');
      const areaValue=String(properties.area), momentValue=String(appliedI);
      areaInput.value=areaValue;
      momentInput.value=momentValue;
      invalidate();
      const shapeName=shape==='rectangle'?'Solid rectangle':shape==='hollow-rectangle'?'Hollow rectangle':shape==='solid-circle'?'Solid circle':shape==='hollow-circle'?'Hollow circle':shape==='channel'?'Open channel (web left)':shape==='i-section'?'I-section':'L-angle (web left, bottom leg right)';
      const centroidText=properties.centroid
        ? '; centroid x '+fmt(properties.centroid.x,5)+' mm, y '+fmt(properties.centroid.y,5)+' mm'
        : '';
      const moments=rectangle
        ? '; Ixx '+fmtSectionMoment(properties.secondMoment)+' mm⁴; Iyy '+fmtSectionMoment(properties.secondMomentPerpendicular)+' mm⁴; applied '+axisName+' '+fmtSectionMoment(appliedI)+' mm⁴'+centroidText
        : '; I '+fmtSectionMoment(properties.secondMoment)+' mm⁴ about any centroidal diameter'+centroidText;
      const principalMetrics='; Ixy '+fmtSectionMoment(properties.productOfInertia)+' mm⁴; principal I1 '+fmtSectionMoment(properties.principalMomentMajor)+' mm⁴; principal I2 '+fmtSectionMoment(properties.principalMomentMinor)+' mm⁴; principal r1 '+(properties.principalRadiusOfGyrationMajor===null?'unavailable':fmt(properties.principalRadiusOfGyrationMajor,5)+' mm')+'; principal r2 '+(properties.principalRadiusOfGyrationMinor===null?'unavailable':fmt(properties.principalRadiusOfGyrationMinor,5)+' mm')+'; I1 axis '+fmt(properties.principalAxisAngleDegrees,5)+'° counter-clockwise from +x; I1 unit direction (vx, vy) ('+roundTripNumber(properties.principalAxisDirection.x)+', '+roundTripNumber(properties.principalAxisDirection.y)+'); I2 unit direction (wx, wy) ('+roundTripNumber(properties.principalMinorAxisDirection.x)+', '+roundTripNumber(properties.principalMinorAxisDirection.y)+')';
      const faceValue = value => value===null ? 'unavailable' : fmt(value,5);
      const principalSectionModuli=angle
        ? '; principal S1(+/−) '+faceValue(properties.principalSectionModulusMajorPositive)+'/'+faceValue(properties.principalSectionModulusMajorNegative)+' mm³; principal c1(+/−) '+faceValue(properties.principalExtremeFiberDistanceMajorPositive)+'/'+faceValue(properties.principalExtremeFiberDistanceMajorNegative)+' mm; principal S2(+/−) '+faceValue(properties.principalSectionModulusMinorPositive)+'/'+faceValue(properties.principalSectionModulusMinorNegative)+' mm³; principal c2(+/−) '+faceValue(properties.principalExtremeFiberDistanceMinorPositive)+'/'+faceValue(properties.principalExtremeFiberDistanceMinorNegative)+' mm'
        : '';
      const polarMetric=properties.polarSecondMoment===null
        ? '; Jp unavailable (> max; polar area moment, not a torsional constant)'
        : '; Jp '+fmtSectionMoment(properties.polarSecondMoment)+' mm⁴ (polar area moment, not a torsional constant)';
      const polarRadiusMetric=properties.polarRadiusOfGyration===null
        ? '; rp unavailable (> max; polar radius of gyration)'
        : '; rp '+fmt(properties.polarRadiusOfGyration,5)+' mm (polar radius of gyration)';
      const sectionMetrics=polarMetric+polarRadiusMetric+'; Sx '+fmt(properties.sectionModulusX,5)+' mm³; Sx(+y/−y) '+faceValue(properties.sectionModulusXPositive)+'/'+faceValue(properties.sectionModulusXNegative)+' mm³; cX(+y/−y) '+faceValue(properties.extremeFiberDistanceAboutXPositive)+'/'+faceValue(properties.extremeFiberDistanceAboutXNegative)+' mm; Sy '+fmt(properties.sectionModulusY,5)+' mm³; Sy(+x/−x) '+faceValue(properties.sectionModulusYPositive)+'/'+faceValue(properties.sectionModulusYNegative)+' mm³; cY(+x/−x) '+faceValue(properties.extremeFiberDistanceAboutYPositive)+'/'+faceValue(properties.extremeFiberDistanceAboutYNegative)+' mm; rx '+fmt(properties.radiusOfGyrationX,5)+' mm; ry '+fmt(properties.radiusOfGyrationY,5)+' mm; cX '+fmt(properties.extremeFiberDistanceAboutX,5)+' mm; cY '+fmt(properties.extremeFiberDistanceAboutY,5)+' mm';
      const result=$('section-result');
      result.setAttribute('data-section-shape',shape);
      if(properties.centroid&&Number.isFinite(properties.centroid.x)&&Number.isFinite(properties.centroid.y)){
        result.setAttribute('data-section-centroid-x-mm',roundTripNumber(properties.centroid.x));
        result.setAttribute('data-section-centroid-y-mm',roundTripNumber(properties.centroid.y));
      }else{
        result.removeAttribute('data-section-centroid-x-mm');
        result.removeAttribute('data-section-centroid-y-mm');
      }
      setSectionResultMetricAttributes(result,properties);
      result.textContent=shapeName+': area '+fmt(properties.area,5)+' mm²'+moments+principalMetrics+principalSectionModuli+sectionMetrics+', applied to member '+memberId+'.';
    } catch(error) {
      clearSectionResult();
      $('section-result').textContent='Not applied: '+error.message;
    }
  }
  function exportSectionPropertiesCsv() {
    try {
      const {shape,dimensions,properties,angle}=readSectionProperties();
      const shapeName=shape==='rectangle'?'Solid rectangle':shape==='hollow-rectangle'?'Hollow rectangle':
        shape==='solid-circle'?'Solid circle':shape==='hollow-circle'?'Hollow circle':
        shape==='channel'?'Open channel (web left)':shape==='i-section'?'I-section':'L-angle (web left, bottom leg right)';
      const rows=[['Property','Value','Unit'],['Shape',shapeName,'']];
      const dimensionLabels={
        width:['Outer width B','mm'],height:['Outer depth H','mm'],
        innerWidth:['Inner width bi','mm'],innerHeight:['Inner depth hi','mm'],
        diameter:['Outer diameter Do','mm'],innerDiameter:['Inner diameter Di','mm'],
        webThickness:['Web thickness tw','mm'],flangeThickness:['Flange thickness tf','mm'],
        thickness:['L-angle leg thickness t','mm']
      };
      for(const [key,value] of Object.entries(dimensions)) {
        const label=dimensionLabels[key];
        if(label) rows.push([label[0],value,label[1]]);
      }
      const add=(label,value,unit)=>rows.push([label,value===null||value===undefined?'unavailable':value,unit]);
      add('Area A',properties.area,'mm²');
      add('Centroid x',properties.centroid?.x,'mm');
      add('Centroid y',properties.centroid?.y,'mm');
      add('Centroidal second moment Ixx',properties.secondMoment,'mm⁴');
      add('Centroidal second moment Iyy',properties.secondMomentPerpendicular,'mm⁴');
      add('Polar area moment Jp (not a torsional constant)',properties.polarSecondMoment,'mm⁴');
      add('Polar radius of gyration rp',properties.polarRadiusOfGyration,'mm');
      add('Section modulus Sx',properties.sectionModulusX,'mm³');
      add('Section modulus Sy',properties.sectionModulusY,'mm³');
      add('Sx for +y face',properties.sectionModulusXPositive,'mm³');
      add('Sx for -y face',properties.sectionModulusXNegative,'mm³');
      add('Sy for +x face',properties.sectionModulusYPositive,'mm³');
      add('Sy for -x face',properties.sectionModulusYNegative,'mm³');
      add('cX to +y face',properties.extremeFiberDistanceAboutXPositive,'mm');
      add('cX to -y face',properties.extremeFiberDistanceAboutXNegative,'mm');
      add('cY to +x face',properties.extremeFiberDistanceAboutYPositive,'mm');
      add('cY to -x face',properties.extremeFiberDistanceAboutYNegative,'mm');
      add('Radius of gyration rx',properties.radiusOfGyrationX,'mm');
      add('Radius of gyration ry',properties.radiusOfGyrationY,'mm');
      add('Product of inertia Ixy',properties.productOfInertia,'mm⁴');
      add('Principal major second moment I1',properties.principalMomentMajor,'mm⁴');
      add('Principal minor second moment I2',properties.principalMomentMinor,'mm⁴');
      add('Principal major axis angle',properties.principalAxisAngleDegrees,'degrees CCW from +x');
      add('Principal major-axis unit vector x component',properties.principalAxisDirection?.x,'dimensionless');
      add('Principal major-axis unit vector y component',properties.principalAxisDirection?.y,'dimensionless');
      add('Principal minor-axis unit vector x component',properties.principalMinorAxisDirection?.x,'dimensionless');
      add('Principal minor-axis unit vector y component',properties.principalMinorAxisDirection?.y,'dimensionless');
      add('Principal radius r1',properties.principalRadiusOfGyrationMajor,'mm');
      add('Principal radius r2',properties.principalRadiusOfGyrationMinor,'mm');
      if(angle) {
        add('Principal c1 to + face',properties.principalExtremeFiberDistanceMajorPositive,'mm');
        add('Principal c1 to - face',properties.principalExtremeFiberDistanceMajorNegative,'mm');
        add('Principal c2 to + face',properties.principalExtremeFiberDistanceMinorPositive,'mm');
        add('Principal c2 to - face',properties.principalExtremeFiberDistanceMinorNegative,'mm');
        add('Principal S1 to + face',properties.principalSectionModulusMajorPositive,'mm³');
        add('Principal S1 to - face',properties.principalSectionModulusMajorNegative,'mm³');
        add('Principal S2 to + face',properties.principalSectionModulusMinorPositive,'mm³');
        add('Principal S2 to - face',properties.principalSectionModulusMinorNegative,'mm³');
      }
      rows.push(['Scope note','Jp is a polar area moment, not the Saint-Venant torsional constant.','']);
      rows.push(['Scope note','Ideal prismatic section only; no fillets, shear centre, warping or design-code resistance.','']);
      const content=rows.map(row=>row.map(value=>'"'+csvCell(value).replace(/"/g,'""')+'"').join(',')).join('\r\n')+'\r\n';
      downloadCsv('promath-truss-section-properties-'+shape+'.csv',content,'text/csv;charset=utf-8');
      status('Section properties CSV exported for '+shapeName+'.');
    }catch(error){
      status('Section properties CSV export failed: '+error.message,true);
    }
  }
  function isCurrentImport(request){return request===importRequest&&importPending;}
  function finishCurrentImport(request){if(!isCurrentImport(request))return false;importPending=false;return true;}
  function cancelPendingImport(){if(!importPending)return false;importRequest++;importPending=false;status(IMPORT_CANCELLED_STATUS);return true;}
  function invalidate(preserveImportRequest=null){if(preserveImportRequest===null||preserveImportRequest!==importRequest||!importPending)cancelPendingImport();latest=null;latestModel=null;$('disp-card').textContent='—';$('stress-card').textContent='—';$('res-card').textContent='—';$('energy-residual-summary').textContent='Energy balance residual: —';$('energy-residual-summary').setAttribute('data-analysis-state','stale');$('energy-residual-summary').setAttribute('data-energy-residual-j','');$('energy-residual-summary').setAttribute('data-energy-error','');$('member-results').replaceChildren(el('tr',null)); $('member-results').firstChild.append(el('td','Run analysis to see results.',{colspan:7}));$('joint-results').replaceChildren();$('reactions').replaceChildren();$('verification').textContent='';updatePreview();}
  function svgNode(tag,attrs,text){const e=document.createElementNS(SVG,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));if(text!=null)e.textContent=String(text);return e;}
  function dimensionLabel(name,value,attrs){const formatted=fmt(value,4);return svgNode('text',{...attrs,'data-dimension-label':name,role:'text','aria-label':'Section dimension '+name+': '+formatted+' millimetres'},name+'='+formatted+' mm');}
  function appendCompositeSectionDetail(svg,shape,webThickness,flangeThickness){
    const x=220,y=116,width=120,height=108,left=x+12,right=x+width-12,top=y+12,bottom=y+height-12,web=12,flange=12,mid=x+width/2;
    const path=shape==='channel'
      ?'M '+left+' '+top+' H '+right+' V '+(top+flange)+' H '+(left+web)+' V '+(bottom-flange)+' H '+right+' V '+bottom+' H '+left+' Z'
      :'M '+left+' '+top+' H '+right+' V '+(top+flange)+' H '+(mid+web/2)+' V '+(bottom-flange)+' H '+right+' V '+bottom+' H '+left+' V '+(bottom-flange)+' H '+(mid-web/2)+' V '+(top+flange)+' H '+left+' Z';
    svg.append(svgNode('rect',{x,y,width,height,fill:'none',stroke:'currentColor','stroke-dasharray':'4 3','data-section-detail-frame':shape}));
    svg.append(svgNode('path',{d:path,fill:'#b8cbe2',stroke:'#355578','stroke-width':2,'data-section-detail':shape,
      'data-section-detail-web-thickness-mm':webThickness,'data-section-detail-flange-thickness-mm':flangeThickness}));
    svg.append(svgNode('text',{x:x+width/2,y:y+height-1,'text-anchor':'middle',fill:'currentColor','font-size':10,'data-section-detail-label':shape},'Web/flange detail — not to scale'));
  }
  function appendHollowSectionDetail(svg,shape,wallX,wallY=null){
    const x=220,y=116,width=120,height=108;
    svg.append(svgNode('rect',{x,y,width,height,fill:'none',stroke:'currentColor','stroke-dasharray':'4 3','data-section-detail-frame':shape}));
    if(shape==='hollow-circle'){
      const cx=x+width/2,cy=y+48,r=42,innerRadius=30;
      svg.append(svgNode('circle',{cx,cy,r,fill:'#b8cbe2',stroke:'#355578','stroke-width':2,
        'data-section-detail':shape,'data-section-detail-wall-thickness-mm':wallX}));
      svg.append(svgNode('circle',{cx,cy,r:innerRadius,fill:'rgba(127,127,127,.05)',stroke:'#355578','stroke-width':2,
        'data-section-detail-inner':shape}));
    }else{
      const left=x+12,right=x+width-12,top=y+12,bottom=y+height-12,wall=12;
      svg.append(svgNode('rect',{x:left,y:top,width:right-left,height:bottom-top,fill:'#b8cbe2',stroke:'#355578','stroke-width':2,
        'data-section-detail':shape,'data-section-detail-wall-x-mm':wallX,'data-section-detail-wall-y-mm':wallY}));
      svg.append(svgNode('rect',{x:left+wall,y:top+wall,width:right-left-2*wall,height:bottom-top-2*wall,
        fill:'rgba(127,127,127,.05)',stroke:'#355578','stroke-width':2,'data-section-detail-inner':shape}));
    }
    svg.append(svgNode('text',{x:x+width/2,y:y+height-1,'text-anchor':'middle',fill:'currentColor','font-size':10,
      'data-section-detail-label':shape},'Wall detail — not to scale'));
  }
  function updatePreview() {
    try {
      const info=fem.inspectJSON(fem.exportJSON(readModel()));
      const model=info.model,bounds=info.bounds,scale=500/Math.max(bounds.width,bounds.height,0.1);
      const point=(x,y)=>[310+(Number(x)-bounds.centerX)*scale,190-(Number(y)-bounds.centerY)*scale];
      const group=svgNode('g',{}),nodeById=new Map(model.nodes.map(node=>[String(node.id).trim(),node]));
      const line=(a,b,attrs={})=>group.append(svgNode('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],...attrs}));
      model.members.forEach(member=>{
        const a=nodeById.get(String(member.a).trim()),b=nodeById.get(String(member.b).trim());
        const pa=point(a.x,a.y),pb=point(b.x,b.y);
        line(pa,pb,{stroke:'#78d7ff','stroke-width':3,'stroke-linecap':'round','data-member-id':member.id});
        if($('show-labels').value==='all')group.append(svgNode('text',{x:(pa[0]+pb[0])/2+5,y:(pa[1]+pb[1])/2-8},member.id));
      });
      model.nodes.forEach(node=>{
        const pt=point(node.x,node.y);
        if(node.fixX||node.fixY)group.append(svgNode('rect',{x:pt[0]-9,y:pt[1]-9,width:18,height:18,rx:3,fill:'#30507e',stroke:'#a8c0e2','stroke-width':1}));
        group.append(svgNode('circle',{cx:pt[0],cy:pt[1],r:4,fill:'#e5f3ff','data-node-id':node.id}));
        if($('show-labels').value!=='none')group.append(svgNode('text',{x:pt[0]+9,y:pt[1]-11},node.id));
        const fx=Number(node.fx),fy=Number(node.fy);
        if(Math.hypot(fx,fy)>1e-12){
          const length=30,angle=Math.atan2(-fy,fx),start=[pt[0]-length*Math.cos(angle),pt[1]-length*Math.sin(angle)];
          line(start,pt,{stroke:'#ffe173','stroke-width':2.6});
          const a1=angle+Math.PI*0.82,a2=angle-Math.PI*0.82;
          line(pt,[pt[0]+9*Math.cos(a1),pt[1]+9*Math.sin(a1)],{stroke:'#ffe173','stroke-width':2.6});
          line(pt,[pt[0]+9*Math.cos(a2),pt[1]+9*Math.sin(a2)],{stroke:'#ffe173','stroke-width':2.6});
        }
      });
      group.append(svgNode('text',{x:15,y:362,'font-size':12},'Pre-solve geometry · not to scale'));
      $('plot').replaceChildren(group);
      $('plot').setAttribute('aria-label',`Pre-solve truss geometry preview with ${info.nodeCount} joints and ${info.memberCount} members. Supports and applied loads are shown. Topology does not certify stability.`);
      addResultRows('member-metrics',info.memberMetrics,m=>[m.id,m.startNodeId,m.endNodeId,fmt(m.length,4),fmt(m.area*1e6,4),fmt(m.volume,4),fmt(m.elasticModulus/1e9,4),fmt(m.axialStiffness/1e6,4),m.density===null?'—':fmt(m.density,4),m.mass===null?'—':fmt(m.mass,4),m.secondMoment===null?'—':fmtSectionMoment(m.secondMoment*1e12),m.effectiveLengthFactor===null?'—':fmt(m.effectiveLengthFactor,4),fem.formatEulerInputStatus(m.eulerInputStatus),m.eulerCriticalLoad===null?'—':fmt(m.eulerCriticalLoad/1000,5)]);
      const unit=info.inputUnits.forces,divisor=unit==='N'?1:1000;
      const components=info.connectedComponentCount===1?'connected component':'connected components';
      const isolated=info.isolatedNodeCount===1?'isolated joint':'isolated joints';
      const knownDensityMemberCount=info.memberCount-info.unknownDensityMemberCount;
      const missingDensityLabel=info.unknownDensityMemberCount===1?'member':'members';
      const massSummary=info.totalMemberMass!==null
        ? `estimated total mass ${fmt(info.totalMemberMass,4)} kg`
        : knownDensityMemberCount
          ? `known mass subtotal ${fmt(info.knownMemberMassSubtotal,4)} kg · ${info.unknownDensityMemberCount} ${missingDensityLabel} missing density`
          : `mass estimate unavailable · ${info.unknownDensityMemberCount} ${missingDensityLabel} missing density`;
      $('preview-summary').textContent=`Model overview · ${info.nodeCount} joints · ${info.memberCount} members · ${info.connectedComponentCount} ${components} · ${info.isolatedNodeCount} ${isolated} · total member length ${fmt(info.totalMemberLength,4)} m · axial member volume Σ(L·A) ${fmt(info.totalMemberVolume,4)} m³ · ${massSummary} · bounds ${fmt(bounds.width,4)} × ${fmt(bounds.height,4)} m · applied load ΣFx ${fmt(info.appliedForce.x/divisor,4)} ${unit}, ΣFy ${fmt(info.appliedForce.y/divisor,4)} ${unit} (${info.loadedDofCount} loaded DOFs). Topology is not a stability check.`;
      const selfWeight=info.selfWeight;
      const selfWeightSummary=selfWeight.totalWeightN!==null
        ? `Complete member self-weight estimate ${fmt(selfWeight.totalWeightN/1000,5)} kN`
        : `Known member self-weight subtotal ${fmt(selfWeight.knownWeightN/1000,5)} kN; total unavailable because ${selfWeight.unknownDensityMemberCount} ${selfWeight.unknownDensityMemberCount===1?'member is':'members are'} missing density`;
      const missingDensity=selfWeight.unknownDensityMemberCount;
      $('self-weight-status').textContent=missingDensity===0
        ? 'Density complete'
        : `${missingDensity} ${missingDensity===1?'member':'members'} missing density`;
      $('self-weight-summary').textContent=selfWeightSummary+` (g = ${selfWeight.gravity} m/s²). Uniform weight is lumped to the two endpoints as vertical downward loads. Preview only; it is not included in applied joint loads or analysis.`;
      addResultRows('self-weight-members',selfWeight.memberWeights,member=>[
        member.memberId,member.weightN===null?'—':fmt(member.weightN/1000,5)]);
      addResultRows('self-weight-loads',selfWeight.nodalLoads,node=>[node.nodeId,fmt(node.fyN/1000,5)]);
      const eulerReadiness=fem.summarizeEulerInputReadiness(info.memberMetrics);
      $('member-material-count').textContent=`${eulerReadiness.total} ${eulerReadiness.total===1?'member':'members'}`;
      const eulerReadinessStatus=eulerReadiness.total===0
        ? 'No members are available for Euler screening.'
        : eulerReadiness.complete
          ? `Euler inputs complete for all ${eulerReadiness.total} members. Analyze to assess ideal buckling.`
          : `Euler estimate requires both I and K per member. Ready: ${eulerReadiness.ready}/${eulerReadiness.total} · missing I: ${eulerReadiness.missingI} · missing K: ${eulerReadiness.missingK} · not supplied: ${eulerReadiness.notSupplied}.`;
      status(`Preview ready · ${eulerReadinessStatus}`,false);
    } catch(error) {
      $('preview-summary').textContent='Preview unavailable: '+error.message;
      $('self-weight-summary').textContent='Self-weight preview unavailable: '+error.message;
      $('self-weight-status').textContent='Unavailable';
      $('self-weight-members').replaceChildren();$('self-weight-loads').replaceChildren();
      $('member-material-count').textContent='Unavailable';
      const empty=el('tr',null);empty.append(el('td','Correct model inputs to see member metrics.',{colspan:14,class:'empty'}));$('member-metrics').replaceChildren(empty);
      $('plot').replaceChildren(svgNode('text',{x:310,y:190,'text-anchor':'middle'},'Correct model inputs to preview'));
      $('plot').setAttribute('aria-label','Truss preview unavailable because model inputs are invalid.');
      status('Preview unavailable: '+error.message,true);
    }
  }
  function draw() {
    if(!latest||!latestModel) return;
    const svg=$('plot'), m=latestModel, d=latest, xy=new Map(m.nodes.map(node=>[String(node.id),[Number(node.x),Number(node.y)]]));
    const us=new Map(d.displacements.map(z=>[z.id,[z.x,z.y]]));
    const amp=Number($('scale').value);if(!Number.isFinite(amp)||amp<0||amp>100000){status('Deformation amplification must be 0–100000.',true);return;}
    const all=[...xy.values(),...m.nodes.map(node=>{const [x,y]=xy.get(String(node.id)),[ux,uy]=us.get(String(node.id));return [x+amp*ux,y+amp*uy];})];
    const xs=all.map(a=>a[0]),ys=all.map(a=>a[1]);const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    const spread=Math.max(maxX-minX,maxY-minY,0.1),size=300/spread,centerX=(minX+maxX)/2,centerY=(minY+maxY)/2;
    const p=(x,y)=>[310+(x-centerX)*size,190-(y-centerY)*size];
    const g=svgNode('g',{}),line=(a,b,color,width=2,dash='',metadata={})=>g.append(svgNode('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:color,'stroke-width':width,'stroke-linecap':'round',...(dash?{'stroke-dasharray':dash}:{}),...metadata}));
    m.members.forEach(member=>{const a=p(...xy.get(String(member.a))),b=p(...xy.get(String(member.b)));line(a,b,'#7083a4',2,'5 6',{'data-geometry-role':'original-member','data-member-id':member.id});});
    d.members.forEach(member=>{
      const a0=xy.get(member.a),b0=xy.get(member.b),ua=us.get(member.a),ub=us.get(member.b);
      const a=p(a0[0]+amp*ua[0],a0[1]+amp*ua[1]),b=p(b0[0]+amp*ub[0],b0[1]+amp*ub[1]);
      const forceState=member.force>1e-8?'tension':member.force< -1e-8?'compression':'neutral';
      const color=forceState==='tension'?'#46e5b4':forceState==='compression'?'#ffb36e':'#b5c7e2';
      line(a,b,color,4,'',{'data-geometry-role':'deformed-member','data-member-id':member.id,'data-force-state':forceState,'data-axial-force-n':member.force});
      if($('show-labels').value==='all')g.append(svgNode('text',{x:(a[0]+b[0])/2+5,y:(a[1]+b[1])/2-8,'font-size':12},member.id));
    });
    m.nodes.forEach(node=>{
      const [x,y]=xy.get(String(node.id)),pt=p(x,y);
      if(node.fixX||node.fixY)g.append(svgNode('rect',{x:pt[0]-9,y:pt[1]-9,width:18,height:18,rx:3,fill:'#30507e',stroke:'#a8c0e2','stroke-width':1}));
      g.append(svgNode('circle',{cx:pt[0],cy:pt[1],r:4,fill:'#e5f3ff'}));
      if($('show-labels').value!=='none')g.append(svgNode('text',{x:pt[0]+9,y:pt[1]-11},node.id));
      const fx=Number(node.fx),fy=Number(node.fy);
      if(Math.hypot(fx,fy)>1e-12){const length=30,angle=Math.atan2(-fy,fx),start=[pt[0]-length*Math.cos(angle),pt[1]-length*Math.sin(angle)];line(start,pt,'#ffe173',2.6,'',{'data-geometry-role':'applied-load','data-node-id':node.id,'data-force-x-kN':fx,'data-force-y-kN':fy});const a1=angle+Math.PI*0.82,a2=angle-Math.PI*0.82;line(pt,[pt[0]+9*Math.cos(a1),pt[1]+9*Math.sin(a1)],'#ffe173',2.6,'',{'data-geometry-role':'load-arrowhead','data-node-id':node.id,'data-arrowhead-index':1});line(pt,[pt[0]+9*Math.cos(a2),pt[1]+9*Math.sin(a2)],'#ffe173',2.6,'',{'data-geometry-role':'load-arrowhead','data-node-id':node.id,'data-arrowhead-index':2});}
    });
    g.append(svgNode('text',{x:15,y:362,fill:'#a5c1dc'},'Deformation ×'+fmt(amp,4)+' · Geometry not to scale'));svg.replaceChildren(g);svg.setAttribute('aria-label','Solved truss deformation with original geometry, member force colors and applied loads.');
  }
  function addResultRows(target, data, formatter) {
    const rows=data.map(item=>{const tr=el('tr',null);formatter(item).forEach(value=>tr.append(el('td',value)));return tr;});
    $(target).replaceChildren(...rows);
  }
  function showResult(result,model){
    latest=result;latestModel=model;
    $('disp-card').textContent=fmt(result.maxDisplacement.magnitude*1000)+' mm · '+result.maxDisplacement.id;
    $('stress-card').textContent=fmt(Math.abs(result.maxStress.stress)/1e6)+' MPa · '+result.maxStress.id;
    $('res-card').textContent=result.residual.toExponential(2);
    const energySummary=$('energy-residual-summary');
    energySummary.textContent='Energy balance residual = '+fmt(result.energyResidual)+' J';
    energySummary.setAttribute('data-analysis-state','valid');
    energySummary.setAttribute('data-energy-residual-j',roundTripNumber(result.energyResidual));
    energySummary.setAttribute('data-energy-error',roundTripNumber(result.energyError));
    addResultRows('member-results',result.members,m=>[m.id,fmt(m.force/1000),fmt(m.stress/1e6),m.type,
      fmtEulerPercent(m.eulerUtilization,m.eulerUtilizationRange),
      fmtEulerRange(m.eulerLoadRatio,m.eulerLoadRatioRange),m.eulerAssessment]);
    addResultRows('joint-results',result.displacements,n=>[n.id,fmt(n.x*1000),fmt(n.y*1000),fmt(n.magnitude*1000)]);
    addResultRows('reactions',result.reactions,r=>[r.id,fmt(r.rx/1000),fmt(r.ry/1000)]);
    $('verification').textContent='Force balance: ΣFx = '+fmt(result.forceBalance.x)+' N, ΣFy = '+fmt(result.forceBalance.y)+' N. Max free DOF residual / load scale = '+result.residual.toExponential(3)+'. Elastic strain energy = '+fmt(result.elasticEnergy)+' J. Energy balance residual = '+fmt(result.energyResidual)+' J. Normalized energy identity error = '+result.energyError.toExponential(3)+'.';
    draw();status('Analysis complete · '+result.nodes.length+' joints, '+result.members.length+' members.');
  }
  function analyze(successNotice=''){
    const cancelledImport=cancelPendingImport();
    try {
      const model=readModel();
      showResult(fem.solve(model),model);
      if(typeof successNotice==='string'&&successNotice)status($('status').textContent+' · '+successNotice);
      if(cancelledImport)status($('status').textContent+' · Pending import cancelled; analysis used the current model.');
    } catch(error) {
      invalidate();
      status((cancelledImport?'Pending import cancelled; ':'')+error.message,true);
    }
  }
  function download(name,content,mime){const link=el('a',null);const url=URL.createObjectURL(new Blob([content],{type:mime}));link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);}
  function downloadCsv(name,content,mime){
    // Canonicalize records to CRLF, terminate non-empty CSV with CRLF, and emit one leading UTF-8 BOM.
    const body=String(content).replace(/^\uFEFF+/,'').replace(/\r\n|\r|\n/g,'\r\n');
    const records=body && !body.endsWith('\r\n') ? body+'\r\n' : body;
    download(name,'\uFEFF'+records,mime||'text/csv;charset=utf-8');
  }
  const csvCell = value => {
    if (typeof value === 'number') {
      if (!Number.isFinite(value)) throw Error('Results CSV numeric values must be finite.');
      return Object.is(value,-0) ? '-0' : String(value);
    }
    return String(value ?? '');
  };
  function csv() {
    if(!latest){status('Run analysis before exporting results.',true);return;}
    try {
      const rows=[['Member','Axial force (kN)','Stress (MPa)','Strain','Euler utilization (%)','Euler load ratio Pcr/Pcomp (-)','Euler assessment'],
        ...latest.members.map(m=>[m.id,m.force/1000,m.stress/1e6,m.strain,m.eulerUtilization===null?'':m.eulerUtilization*100,m.eulerLoadRatio===null?'':m.eulerLoadRatio,m.eulerAssessment]),
        [],['Joint','Ux (mm)','Uy (mm)'],...latest.displacements.map(n=>[n.id,n.x*1000,n.y*1000]),
        [],['Support','Rx (kN)','Ry (kN)'],...latest.reactions.map(r=>[r.id,r.rx/1000,r.ry/1000])];
      const content=rows.map(row=>row.map(value=>'"'+csvCell(value).replace(/"/g,'""')+'"').join(',')).join('\r\n')+'\r\n';
      downloadCsv('promath-truss-results.csv',content,'text/csv;charset=utf-8');
    } catch(error) {
      status('Results CSV export failed: '+error.message,true);
    }
  }
  function materialCsv(){try{downloadCsv('promath-truss-material-schedule.csv',fem.exportMaterialCSV(readModel()),'text/csv;charset=utf-8');status('Validated member material schedule exported.');}catch(error){status('Material schedule export failed: '+error.message,true);}}
  function selfWeightCsv(){
    try{
      const selfWeight=fem.inspectJSON(JSON.stringify(readModel())).selfWeight;
      const complete=selfWeight.totalWeightN!==null;
      const previewStatus=complete?'complete':'partial-known-subtotal';
      const rows=[['Joint ID','Equivalent Fy (kN)','Preview status','Members missing density'],
        ...selfWeight.nodalLoads.map(node=>[
          node.nodeId,node.fyN/1000,previewStatus,selfWeight.unknownDensityMemberCount
        ])];
      const content=rows.map(row=>row.map(value=>'"'+csvCell(value).replace(/"/g,'""')+'"').join(',')).join('\r\n')+'\r\n';
      downloadCsv('promath-truss-self-weight-loads.csv',content,'text/csv;charset=utf-8');
      const missing=selfWeight.unknownDensityMemberCount;
      status(complete
        ? 'Complete self-weight equivalent Fy loads exported in kN.'
        : 'Partial self-weight loads exported; '+missing+' '+(missing===1?'member':'members')+' missing density, so rows contain known contributions only.');
    }catch(error){
      status('Self-weight CSV export failed: '+error.message,true);
    }
  }
  $('section-shape').addEventListener('change',updateSectionShape);
  ['section-width','section-height','section-inner-width','section-inner-height','section-web-thickness','section-flange-thickness','section-angle-thickness','section-diameter','section-inner-diameter'].forEach(id=>$(id).addEventListener('input',updateSectionSketch));
  $('section-member').addEventListener('change',clearSectionResult);
  $('section-axis').addEventListener('change',clearSectionResult);
  $('section-properties-apply').addEventListener('click',applySectionProperties);
  $('export-section-properties-csv').addEventListener('click',exportSectionPropertiesCsv);
  $('load-example').addEventListener('click',()=>{renderModel(fem.getExample($('example').value));analyze();});
  $('reset').addEventListener('click',()=>{renderModel(fem.getExample($('example').value));analyze();});
  $('add-node').addEventListener('click',()=>{appendRow('nodes',{id:'N'+($('nodes').children.length+1),x:0,y:0,fixX:false,fixY:false,fx:0,fy:0});invalidate();});
  $('add-member').addEventListener('click',()=>{const nodes=readRows('nodes');appendRow('members',{id:'M'+($('members').children.length+1),a:nodes[0]?.id||'',b:nodes[1]?.id||'',E:210,area:1000,density:'',I:'',K:''});syncSectionMembers();invalidate();});
  // Input is the authoritative edit signal. A delayed blur-only change event from a field
  // edited before file selection must not cancel the newer asynchronous import.
  $('nodes').addEventListener('input',invalidate);
  $('members').addEventListener('input',event=>{
    const field=event.target?.dataset?.field;
    if(field==='id')syncSectionMembers();
    if(['id','area','I'].includes(field))clearSectionResult();
    invalidate();
  });
  $('solve').addEventListener('click',analyze);$('scale').addEventListener('change',draw);$('show-labels').addEventListener('change',draw);
  $('export-model').addEventListener('click',()=>{try{download('promath-truss-model.json',fem.exportJSON(readModel()),'application/json;charset=utf-8');status('Validated model JSON exported.');}catch(err){status('Export failed: '+err.message,true);}});
  $('import-model').addEventListener('change',async event=>{
    const file=event.target.files?.[0];event.target.value='';if(!file)return;
    // Snapshot immutable File metadata before crossing the asynchronous read boundary.
    const declaredSize=file.size;
    const request=++importRequest;
    importPending=true;
    status('Importing model…',false,true);
    try {
      fem.validateImportByteLength(declaredSize);
      const bytes=await file.arrayBuffer();
      // A newer selection supersedes a slower earlier read; stale data/errors must not win.
      if(!isCurrentImport(request))return;
      // Enforce the same budget against the actual payload, not only File.size metadata.
      fem.validateImportByteLength(declaredSize,bytes?.byteLength);
      // Keep strict byte decoding in the canonical FEM import boundary.
      const text=fem.decodeImportBytes(bytes);
      if(!isCurrentImport(request))return;
      const imported=fem.importJSON(text);
      const inputUnits=fem.describeUnits(imported);
      const model=fem.fromLegacy(imported);
      if(!isCurrentImport(request))return;
      if(!renderModel(model,request))return;
      if(!finishCurrentImport(request))return;
      const unitNotice=inputUnits.system==='legacy-si'
        ? 'Legacy SI input converted to Studio units.'
        : 'Studio units retained from file.';
      const optionalUnitsNotice='Optional property units in file: density '+inputUnits.density+
        ', I '+inputUnits.secondMoment+', K '+inputUnits.effectiveLengthFactor+'.';
      analyze(unitNotice+' '+optionalUnitsNotice);
    } catch(err) {
      if(!finishCurrentImport(request))return;
      status('Import failed: '+err.message,true);
    }
  });
  $('export-csv').addEventListener('click',csv);$('export-material-csv').addEventListener('click',materialCsv);$('export-self-weight-csv').addEventListener('click',selfWeightCsv);
  $('export-svg').addEventListener('click',()=>{if(!latest){status('Analyze before exporting SVG.',true);return;}const svg=$('plot').cloneNode(true);svg.setAttribute('xmlns',SVG);svg.setAttribute('width','1240');svg.setAttribute('height','760');svg.setAttribute('preserveAspectRatio','xMidYMid meet');svg.setAttribute('role','img');svg.setAttribute('aria-labelledby','truss-export-title truss-export-description');svg.removeAttribute('aria-label');const title=svgNode('title',{id:'truss-export-title'},'ProMathStudio truss deformation analysis');const description=svgNode('desc',{id:'truss-export-description'},'The original truss members are shown as dotted lines. The solved deformation is colored by tension or compression and amplified for visibility.');svg.insertBefore(title,svg.firstChild);svg.insertBefore(description,title.nextSibling);const background=svgNode('rect',{x:0,y:0,width:620,height:380,fill:'#09152a'});svg.insertBefore(background,description.nextSibling);download('promath-truss-deformation.svg',new XMLSerializer().serializeToString(svg),'image/svg+xml;charset=utf-8');});
  updateSectionShape();
  renderModel(fem.getExample('triangle'));analyze();
})();
