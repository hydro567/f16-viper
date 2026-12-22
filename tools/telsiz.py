"""Oyundaki telsiz cümlelerini js/oyun/gorev.js içindeki SOZ listesinden seslendirir: py tools/telsiz.py"""
import re, os, asyncio, edge_tts
k = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); t = open(k + '/js/oyun/gorev.js', encoding='utf8').read()
S = re.findall(r"\b([kpg]_\w+):'([^']+)'", t[t.index('SOZ='):t.index('const kiyi')])
async def yap(sm, i, m):
    async with sm:
        ses, hiz, ton = {'k': ('tr-TR-EmelNeural', '+10%', '-2Hz'), 'p': ('tr-TR-AhmetNeural', '+12%', '+4Hz'), 'g': ('tr-TR-AhmetNeural', '-4%', '-14Hz')}[i[0]]
        await edge_tts.Communicate(m, ses, rate=hiz, pitch=ton).save(f'{k}/assets/ses/{i}.mp3')
async def hepsi():
    sm = asyncio.Semaphore(4); await asyncio.gather(*[yap(sm, *x) for x in S if not os.path.exists(f'{k}/assets/ses/{x[0]}.mp3')]); print(len(S), 'cümle')
asyncio.run(hepsi())
