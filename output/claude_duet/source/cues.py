import json,re
A=json.load(open('../asr_medium.json'))
flat=[]
for s in A:
    for w,a,b in s['w']: flat.append([w,a,b])
# fix ASR tokens
out=[]
i=0
while i<len(flat):
    w,a,b=flat[i]
    if w=='nge' and flat[i+1][0].startswith('-noding'): out.append(['ngoding,',a,flat[i+1][2]]);i+=2;continue
    if w=='progress' and flat[i+1][0].startswith('-nya'): out.append(['progresnya',a,flat[i+1][2]]);i+=2;continue
    if w.startswith('-ngentik'): w='ngetik,'
    if w.startswith('proyek'): w='project,'
    out.append([w,a,b]);i+=1
flat=out
C=[
("*Claude baru aja ngeluarin *Claude *Duet,","Claude just *launched *Claude *Duet."),
("ini *bedanya dengan *Claude *chat dan *Claude *Code!","Here's how it *differs from *Claude *chat and *Claude *Code!"),
("*Claude *chat: kamu *tanya, dia *jawab.","*Claude *chat: you *ask, it *answers."),
("Buat *nulis, *merangkum, *diskusi.","For *writing, *summarising, *discussing."),
("Kamu *berhenti ngetik, dia ikut *berhenti.","You *stop typing, it *stops too."),
("*Claude *Code: partner *ngoding.","*Claude *Code: your *coding partner."),
("Baca *seluruh *project, *edit file langsung di *laptop kamu,","It *reads your whole *project, *edits files right on your *laptop"),
("dan *jalanin *perintah.","and *runs *commands."),
("Bahkan *video *ini dibuat pakai *Claude *Code.","Even *this *video was made with *Claude *Code."),
("Nah, sekarang ada *Claude *Duet:","Now there's *Claude *Duet:"),
("*asisten *pribadi di *HP kamu.","a *personal *assistant on your *phone."),
("Dia nyambung ke *email, *kalender, dan *Google *Drive kamu,","It connects to your *email, *calendar and *Google *Drive,"),
("lalu ngecek *secara *berkala.","and checks them *regularly."),
("Tiap *pagi kamu dapat *ringkasan:","Every *morning you get a *summary:"),
("apa yang *penting dan apa yang perlu *dibalas.","what *matters and what needs a *reply."),
("Tugas yang *panjang, dia *kerjain *sendiri,","It handles *long tasks *on *its *own,"),
("dan *progresnya bisa kamu pantau di halaman *Tasks.","and you can track *progress on the *Tasks page."),
("*Duet juga bisa nyuruh *komputer kamu *kerja,","*Duet can also put your *computer to *work,"),
("misalnya buka sesi *Claude *Code di *laptop,","like opening a *Claude *Code session on your *laptop,"),
("langsung dari *HP.","right from your *phone."),
("Tapi *tenang, *kirim *pesan atau *bayar sesuatu,","Don't *worry: *sending *messages or *paying for anything"),
("tetap *nunggu *izin kamu.","still waits for your *approval."),
("*Duet sudah termasuk di *Pro, *Max, *Ultra, dan *Team,","*Duet comes with *Pro, *Max, *Ultra and *Team,"),
("tapi pakai *kuota *paket kamu.","but it uses your *plan's *usage *limits."),
("Udah coba *Claude *Duet?","Tried *Claude *Duet yet?"),
("Coba *komen di *bawah!","*Comment *below!"),
]
k=0;cues=[]
norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
for idt,ent in C:
    ws=idt.split();row=[]
    for w in ws:
        kw=w.startswith('*');w=w.lstrip('*')
        fw=flat[k];k+=1
        if norm(fw[0])[:3]!=norm(w)[:3]: print('MISMATCH',w,fw)
        row.append([w,round(fw[1],2),1 if kw else 0])
    end=flat[k-1][2]
    en=[[w.lstrip('*'),1 if w.startswith('*') else 0] for w in ent.split()]
    cues.append({'a':row[0][1],'e':round(end,2),'w':row,'en':en})
assert k==len(flat),(k,len(flat))
json.dump(cues,open('cues.json','w'),ensure_ascii=False)
for c in cues: print(c['a'],c['e'],' '.join(w for w,_,_ in c['w']))
