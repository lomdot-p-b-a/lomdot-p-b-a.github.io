# Checks that every lomda page loads the AI helper, that it sees content, summary and question bank, and that the system text stays under the worker cap (80,000 chars).
import asyncio,glob,json,os
from playwright.async_api import async_playwright
import sys; R=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
async def main():
    files=sorted(f for f in glob.glob(R+"/*/*.html") if "/_engine/" not in f)
    out=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page()
        for f in files:
            html=open(f,encoding="utf-8").read()
            if "ai.js" not in html: out.append((f,"NO-AI")); continue
            await pg.goto("file://"+f); await pg.wait_for_timeout(250)
            r=await pg.evaluate("""()=>{try{const s=window.__aiSystem?window.__aiSystem():null; if(!s) return {err:'no fn'};
              const i=s.indexOf('=== תוכן הלומדה ==='), j=s.indexOf('=== הסיכום של הלומדה ==='), k=s.indexOf('=== בנק השאלות של הלומדה ===');
              return {len:s.length, lomda:j-i, sum:k-j, quiz:s.length-k, nq:(s.slice(k).match(/\\nש: |\\] ש: /g)||[]).length}}catch(e){return {err:String(e)}}}""")
            out.append((f.replace(R+"/",""),r))
        await b.close()
    bad=[x for x in out if not isinstance(x[1],dict) or "err" in x[1] or x[1].get("nq",0)==0 or x[1].get("len",0)>79000]
    print("pages",len(out),"problems",len(bad)); [print(x) for x in bad]
asyncio.run(main())
