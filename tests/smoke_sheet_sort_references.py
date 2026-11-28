"""Browser regression: stable row sort preserves formula identities across sheets."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, executable_path=os.getenv("CHROMIUM_PATH") or None, args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 1200, "height": 900})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.set_content((ROOT / "index.html").read_text(encoding="utf-8"), wait_until="load")
        page.locator('[data-workspace="data"]').click()
        state = {"version":1,"selected":"sheet-1","tables":[
            {"id":"sheet-1","name":"Data1","columns":["A","B","C"],"rows":[
                ["20","=A1+1","=SUM(A1:A3)"],["5","=A2+1",""],["10","=A3+1",""]]},
            {"id":"sheet-2","name":"Other","columns":["A","B","C","D"],"rows":[
                ["=Data1!$A$1+Data1!A2","='Data1'!B3",'="A1"','="A""1"']]}]}
        page.evaluate("(s) => MathStudio.dataTables.restoreState(s)", state)
        assert page.evaluate("MathStudio.dataTables.calculate(MathStudio.dataTables.tables[1])[0].slice(0,2)") == [25,11]
        # Structural row/column edits must not rewrite A1-like text inside quoted formula literals.
        page.evaluate("MathStudio.dataTables.insertRow(0)")
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice(0,2)") == ["=Data1!$A$2+Data1!A3","='Data1'!B4"]
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice(2)") == ['="A1"','="A""1"']
        page.evaluate("MathStudio.dataTables.deleteRow(0)")
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice(0,2)") == ["=Data1!$A$1+Data1!A2","='Data1'!B3"]
        page.evaluate("MathStudio.dataTables.insertColumn(0)")
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice(0,2)") == ["=Data1!$B$1+Data1!B2","='Data1'!C3"]
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice(2)") == ['="A1"','="A""1"']
        page.evaluate("MathStudio.dataTables.deleteColumn(0)")
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice(0,2)") == ["=Data1!$A$1+Data1!A2","='Data1'!B3"]
        page.evaluate("document.getElementById('dt-sortcol').value='0'")
        page.evaluate("document.getElementById('dt-sort').click()")
        assert page.evaluate("MathStudio.dataTables.active.rows.map(r => r[0])") == ["5","10","20"]
        assert page.evaluate("MathStudio.dataTables.active.rows.map(r => r[1])") == ["=A1+1","=A2+1","=A3+1"]
        assert page.evaluate("MathStudio.dataTables.active.rows[2][2]") == "=SUM(A1:A3)"
        assert page.evaluate("MathStudio.dataTables.calculate()[2][2]") == 35
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0]") == ["=Data1!$A$3+Data1!A1","='Data1'!B2",'="A1"','="A""1"']
        assert page.evaluate("MathStudio.dataTables.calculate(MathStudio.dataTables.tables[1])[0].slice(0,2)") == [25,11]
        saved = page.evaluate("MathStudio.dataTables.exportState()")
        page.evaluate("(s) => MathStudio.dataTables.restoreState(s)", saved)
        assert page.evaluate("MathStudio.dataTables.calculate(MathStudio.dataTables.tables[1])[0].slice(0,2)") == [25,11]
        page.evaluate("MathStudio.dataTables.sortRows(0,'desc')")
        assert page.evaluate("MathStudio.dataTables.active.rows.map(r => r[0])") == ["20","10","5"]
        assert page.evaluate("MathStudio.dataTables.calculate(MathStudio.dataTables.tables[1])[0].slice(0,2)") == [25,11]
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice(2)") == ['="A1"','="A""1"']
        page.evaluate("(s) => MathStudio.dataTables.restoreState(s)", state)
        page.evaluate("MathStudio.dataTables.active.rows[0][2]='=SUM(A1:A2)'")
        before = page.evaluate("MathStudio.dataTables.exportState()")
        page.evaluate("document.getElementById('dt-sort').click()")
        assert "noncontiguous" in page.locator("#dt-status").inner_text()
        assert page.evaluate("MathStudio.dataTables.exportState()") == before
        assert page.evaluate("""() => {try {MathStudio.dataTables.sortRows(99);return false;}
            catch(e){return /Invalid sort column/.test(e.message);}}""")
        assert page.evaluate("MathStudio.dataTables.exportState()") == before
        page.evaluate("""() => MathStudio.dataTables.restoreState({version:1,selected:'sheet-1',
            tables:[{id:'sheet-1',name:'Data1',columns:['A','B'],
            rows:[['2','first'],['1','low'],['2','second']]}]})""")
        page.evaluate("MathStudio.dataTables.sortRows(0,'asc')")
        assert page.evaluate("MathStudio.dataTables.active.rows.map(r => r[1])") == ["low","first","second"]
        # Scientific-notation and decimal cells sort by finite numeric value;
        # blanks stay first ascending, text remains natural-sorted, and ties stay stable.
        page.evaluate("""() => MathStudio.dataTables.restoreState({version:1,selected:'sheet-1',
            tables:[{id:'sheet-1',name:'SortNumeric',columns:['Value','Label','Double'],rows:[
                ['1e3','numeric high','=A1*2'],
                ['2e2','numeric low scientific','=A2*2'],
                ['200','numeric low decimal','=A3*2'],
                ['2.0e2','numeric low exponent','=A4*2'],
                ['banana','text banana',''],
                ['apple','text apple',''],
                ['','blank','=A7+1']
            ]}]})""")
        page.evaluate("MathStudio.dataTables.sortRows(0,'asc')")
        ascending = page.evaluate("""() => ({
            rows: MathStudio.dataTables.active.rows.map(row => row[0]),
            labels: MathStudio.dataTables.active.rows.map(row => row[1]),
            formulas: MathStudio.dataTables.active.rows.map(row => row[2]),
            calculated: MathStudio.dataTables.calculate().map(row => row[2])
        })""")
        assert ascending["rows"] == ["", "2e2", "200", "2.0e2", "1e3", "apple", "banana"], ascending
        assert ascending["labels"] == ["blank", "numeric low scientific", "numeric low decimal",
                                       "numeric low exponent", "numeric high", "text apple", "text banana"], ascending
        assert ascending["formulas"] == ["=A1+1", "=A2*2", "=A3*2", "=A4*2", "=A5*2", "", ""], ascending
        assert ascending["calculated"][:5] == [1, 400, 400, 400, 2000], ascending
        page.evaluate("MathStudio.dataTables.sortRows(0,'desc')")
        descending = page.evaluate("""() => ({
            rows: MathStudio.dataTables.active.rows.map(row => row[0]),
            labels: MathStudio.dataTables.active.rows.map(row => row[1]),
            formulas: MathStudio.dataTables.active.rows.map(row => row[2]),
            calculated: MathStudio.dataTables.calculate().map(row => row[2])
        })""")
        assert descending["rows"] == ["banana", "apple", "1e3", "2e2", "200", "2.0e2", ""], descending
        assert descending["labels"] == ["text banana", "text apple", "numeric high",
                                        "numeric low scientific", "numeric low decimal",
                                        "numeric low exponent", "blank"], descending
        assert descending["formulas"] == ["", "", "=A3*2", "=A4*2", "=A5*2", "=A6*2", "=A7+1"], descending
        assert descending["calculated"][2:] == [2000, 400, 400, 400, 1], descending

        # A qualified aggregate range must be remapped as a unit or rejected.
        page.evaluate("""() => MathStudio.dataTables.restoreState({version:1,selected:'sheet-1',
            tables:[{id:'sheet-1',name:'Data1',columns:['A'],rows:[['20'],['5'],['10']]},
                    {id:'sheet-2',name:'Other',columns:['A'],rows:[
                      ["=SUM('Data1'!A1:A3)"]]}]})""")
        page.evaluate("MathStudio.dataTables.sortRows(0,'asc')")
        assert page.evaluate("MathStudio.dataTables.calculate(MathStudio.dataTables.tables[1])[0][0]") == 35
        page.evaluate("""() => MathStudio.dataTables.restoreState({version:1,selected:'sheet-1',
            tables:[{id:'sheet-1',name:'Data1',columns:['A'],rows:[['20'],['5'],['10']]},
                    {id:'sheet-2',name:'Other',columns:['A'],rows:[
                      ["=SUM('Data1'!A1:A2)"]]}]})""")
        before = page.evaluate("MathStudio.dataTables.exportState()")
        assert page.evaluate("""() => {try{MathStudio.dataTables.sortRows(0,'asc');return false;}
            catch(e){return /noncontiguous/.test(e.message);}}""")
        assert page.evaluate("MathStudio.dataTables.exportState()") == before

        # Sorting must preserve invalid references and valid blank cells inside A1:AF6000.
        page.evaluate("""() => MathStudio.dataTables.restoreState({version:1,selected:'sheet-1',
            tables:[
              {id:'sheet-1',name:'Data1',columns:['A'],rows:[['20'],['5'],['10']]},
              {id:'sheet-2',name:'Other',columns:['A','B','C','D','E','F','G'],rows:[[
                "=SUM('Data1'!A1:A6000)",
                "=SUM('Data1'!A6000:A6000)",
                "='Data1'!AG1",
                "=SUM('Data1'!AG1:AG1)",
                "='Data1'!A6001",
                "=SUM('Data1'!A6001:A6001)",
                "=SUM('Data1'!$A$3:$A$1)"
              ]]}
            ]})""")
        formulas_before = page.evaluate("MathStudio.dataTables.tables[1].rows[0].slice()")
        page.evaluate("MathStudio.dataTables.sortRows(0,'asc')")
        assert page.evaluate("MathStudio.dataTables.active.rows.map(r => r[0])") == ["5","10","20"]
        assert page.evaluate("MathStudio.dataTables.tables[1].rows[0]") == formulas_before
        assert page.evaluate("MathStudio.dataTables.calculate(MathStudio.dataTables.tables[1])[0]") == [
            35, 0, "#REF!", "#REF!", "#REF!", "#REF!", 35
        ]
        assert not errors,errors
        browser.close()
    print("PASS stable sort, cross-sheet references, ranges, rollback and persistence")

if __name__ == "__main__":
    main()
