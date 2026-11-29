"""Browser regression for Data Tables and integration with 2D/3D graphs."""
from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
def main():
 with sync_playwright() as p:
  browser=p.chromium.launch(headless=True,executable_path=os.getenv('CHROMIUM_PATH') or None,args=['--no-sandbox'])
  page=browser.new_page(accept_downloads=True,viewport={'width':1350,'height':920})
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content((ROOT/'index.html').read_text(encoding='utf-8'),wait_until='load')
  page.locator('[data-workspace="data"]').click()
  assert page.locator('#data-panel').is_visible()
  page.evaluate("""() => {MathStudio.dataTables.active.rows[0]=['3','2','=A1*B1'];}""")
  assert page.locator('#dt-sheet tbody tr:first-child th.dt-rownum').inner_text()=='1'
  assert page.evaluate('MathStudio.dataTables.calculate()[0][2]')==6
  assert page.evaluate('MathStudio.dataTables.formula("SUM(A1:A3)+IF(A1>2,5,0)","Data1")')==11
  product_state = {"version":1,"selected":"product","tables":[
   {"id":"product","name":"Product","columns":["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V"],"rows":[
    ["2","3","-4","","notes","=PRODUCT(A1:E1)","=PRODUCT(2,3,4)","=PRODUCT(SUM(A1:B1),2)","=PRODUCT(1e308,1e308,1e-308,1e-308)","=PRODUCT(1e308,1e308)","=PRODUCT(0,1e308,1e308)","","=PRODUCT(1e-200,1e-200,1e200)","=PRODUCT(-1e-308,1e-308)","=PRODUCT(3,5e-324,0.5)","=PRODUCT(0.5,5e-324)","=PRODUCT(-0.5,5e-324)","=PRODUCT(1.5,5e-324)","=PRODUCT(2.5,5e-324)","=PRODUCT(3.5,5e-324)","=PRODUCT(1.5,5e-324,1.0000000000000002,0.9999999999999998)","=PRODUCT(1.5,5e-324,1.0000000000000002,1.0000000000000002)"],
    ["","=PRODUCT(A3:A3)","=PRODUCT(-0,2)","=PRODUCT(1e-308,1e-308)","","","","","","","","=PRODUCT(PRODUCT(-0,2),3)","","","","","","","","","",""]
   ]}
  ]}
  page.evaluate("(state) => MathStudio.dataTables.restoreState(state)", product_state)
  product_values = page.evaluate("MathStudio.dataTables.calculate()[0]")
  assert product_values[5:11] == [-24,24,10,0.9999999999999999,"#NUM!",0]
  assert page.evaluate("MathStudio.dataTables.calculate()[1][1]") == 1
  assert page.evaluate("Object.is(MathStudio.dataTables.calculate()[1][2],-0)") is True
  assert page.evaluate("Object.is(MathStudio.dataTables.calculate()[1][11],-0)") is True
  assert product_values[12] == 1e-200
  assert page.evaluate("Object.is(MathStudio.dataTables.calculate()[0][13],-0)") is True
  assert product_values[14] == 1e-323
  assert product_values[15] == 0
  assert page.evaluate("Object.is(MathStudio.dataTables.calculate()[0][15],-0)") is False
  assert page.evaluate("Object.is(MathStudio.dataTables.calculate()[0][16],-0)") is True
  # Exact half-way products round to even subnormals; the next fixture is just below 1.5 units.
  assert product_values[17:22] == [1e-323,1e-323,2e-323,5e-324,1e-323]
  fallback_product_values = page.evaluate("""() => {
   const originalBigInt=window.BigInt, originalDataView=window.DataView;
   try {
    window.BigInt=undefined; window.DataView=undefined;
    const values=MathStudio.dataTables.calculate();
    return {
     row:values[0],
     negativeUnderflow:Object.is(values[0][13],-0),
     positiveHalfZero:Object.is(values[0][15],0)&&!Object.is(values[0][15],-0),
     negativeHalfZero:Object.is(values[0][16],-0),
     nestedNegativeZero:Object.is(values[1][11],-0)
    };
   } finally {
    window.BigInt=originalBigInt; window.DataView=originalDataView;
   }
  }""")
  assert fallback_product_values['row'][8] == 0.9999999999999999
  assert fallback_product_values['row'][9] == "#NUM!"
  assert fallback_product_values['row'][10] == 0
  assert fallback_product_values['row'][12] == 1e-200
  assert fallback_product_values['row'][14] == 1e-323
  assert fallback_product_values['row'][15] == 0
  assert fallback_product_values['row'][17:22] == [1e-323,1e-323,2e-323,5e-324,1e-323]
  assert fallback_product_values['positiveHalfZero'] is True
  assert fallback_product_values['negativeHalfZero'] is True
  assert fallback_product_values['negativeUnderflow'] is True
  assert fallback_product_values['nestedNegativeZero'] is True
  assert page.evaluate("MathStudio.dataTables.calculate()[1][3]") == 0
  page.evaluate("""() => MathStudio.dataTables.restoreState({version:1,selected:'sheet-1',tables:[
   {id:'sheet-1',name:'Data1',columns:['x','y','z'],rows:[['3','2','=A1*B1'],['1','1','1'],['2','4','8']]}
  ]})""")
  page.evaluate("""() => {MathStudio.dataTables.active.rows[0][2]='=C1';}""")
  assert page.evaluate('MathStudio.dataTables.calculate()[0][2]')=='#CYCLE'
  page.locator('#dt-import').set_input_files({'name':'orders.csv','mimeType':'text/csv','buffer':b'id,sku,amount\n1,A,10\n2,B,25\n3,C,15\n'})
  page.wait_for_function("() => !document.querySelector('#dt-import-preview').hidden")
  page.locator('#dt-import-confirm').evaluate('(e) => e.click()')
  page.wait_for_function('()=>MathStudio.dataTables.tables.some(t=>t.name==="orders")')
  page.locator('#dt-import').set_input_files({'name':'products.json','mimeType':'application/json','buffer':json.dumps([{'id':1,'name':'alpha','price':2},{'id':2,'name':'beta','price':5}]).encode()})
  page.wait_for_function("() => !document.querySelector('#dt-import-preview').hidden")
  page.locator('#dt-import-confirm').evaluate('(e) => e.click()')
  page.wait_for_function('()=>MathStudio.dataTables.tables.some(t=>t.name==="products")')
  # The Combine menu contains native selects. Set their values through DOM
  # without relying on Chromium rendering of the OS-native dropdown popup.
  menu=page.locator('#data-menu-navigation > details').nth(2)
  menu.evaluate('(e)=>e.open=true')
  assert menu.evaluate('(e)=>e.open')
  page.evaluate("""() => {
    const select=(id,label)=>{
      const el=document.getElementById(id);
      const option=[...el.options].find(o=>o.textContent.trim()===label);
      if(!option)throw Error('Missing '+label+' in '+id);
      el.value=option.value;
      el.dispatchEvent(new Event('change',{bubbles:true}));
    };
    select('dt-left','orders');select('dt-right','products');
  }""")
  page.evaluate("""() => {document.getElementById('dt-op').value='left';document.getElementById('dt-run').click()}""")
  assert len(page.evaluate('MathStudio.dataTables.tables.at(-1).rows'))==3
  page.evaluate("""() => {document.getElementById('dt-op').value='unionall';document.getElementById('dt-run').click()}""")
  assert page.evaluate('MathStudio.dataTables.tables.at(-1).rows.length')==5
  page.locator('[data-workspace="graph"]').click()
  page.locator('#workspace-task-select').select_option('table')
  assert page.locator('#ui-graph-table').evaluate('(e)=>e.open')
  page.locator('#dt-graph-table').select_option(label='orders')
  page.locator('#dt-chart-type').select_option('bar')
  page.locator('#dt-graph-x').select_option('1')
  page.locator('#dt-graph-y').select_option('2')
  page.locator('#dt-plot-table').click();assert page.locator('#dt-graph-chart').is_visible()
  page.locator('#dt-chart-type').select_option('pie')
  page.locator('#dt-plot-table').click();assert page.locator('#dt-graph-chart').is_visible()
  page.locator('#dt-chart-type').select_option('scatter')
  page.locator('#dt-graph-x').select_option('0')
  page.locator('#dt-graph-y').select_option('2')
  page.locator('#dt-plot-table').click()
  assert page.evaluate('MathStudio.graphData.getState().points.length')==3
  with page.expect_download() as d:page.locator('#hub-export-project').click()
  project=json.loads(Path(d.value.path()).read_text())
  assert len(project['tables']['tables'])>=5
  page.evaluate('window.confirm=()=>true')
  page.locator('#hub-project-file').set_input_files({'name':'backup.json','mimeType':'application/json','buffer':json.dumps(project).encode()})
  page.wait_for_function('()=>MathStudio.dataTables.tables.length>=5')
  assert 'Saeedmsalehi1990@gmail.com' in page.locator('#about-panel').text_content()
  assert not errors,errors
  browser.close()
 print('PASS Data Tables formulas, join, union, CSV/JSON, bar, pie, graph, backup')
if __name__=='__main__':main()
