#!/usr/bin/env python3
"""python3 subtitles.py <id.srt> <outdir> : English and Malay subtitles on the Indonesian cue times."""
import re, sys, textwrap

EN = """Sixty-seven percent flagged as AI.
After one rewrite, only 5.6 percent.
Tested on ZeroGPT, with the same Chapter 1.
But don't trust that number too quickly.
I'll show you how, what changed, and why your result may differ.
Look at sentences like these.
"In this ever-evolving digital era."
"Plays a very important role."
You've surely read it, maybe written it too.
It sounds academic, but it says almost nothing.
What role?
Important to whom?
Where's the evidence?
Patterns like this are only a sign, not proof.
People write that way too, especially when chasing a deadline.
So our goal is to improve the writing, to make it clear and easy to read.
The skill I use is called AI Detection Reducer,
from ResearchQ.
A skill is a guide you hand to Claude,
so one kind of task is done the same way every time.
The most important part is the list of things that must not change:
numbers, citations, variable names, statistical results,
and how certain each claim is.
If the original says "can improve", the result must not become
"improves".
This skill grew out of the open project avoid-ai-writing,
by Conor Bronsdon.
It works in four steps.
First, you paste text or upload a file.
Second, Claude audits it: every AI-sounding pattern is flagged,
with how serious it is.
Third, it rewrites to match the type of writing and style you want.
Fourth, the result is read once more to catch any patterns
left over.
So what you use is the version after the second check,
not the first one.
For vocabulary, there are tiers.
Some words are always flagged, such as delve,
robust, or leverage in English writing.
Others are flagged only when they cluster in one paragraph.
And there are ordinary words, like "significant" or "effective",
that become a problem only when too dense.
For structure, there are three levels.
P0 must be fixed at once: leftover chatbot talk,
"experts believe" with no expert named, or an empty section
you forgot to fill.
P1 gets fixed before you submit: cliché openings,
bold text everywhere, and empty intensifiers.
P2 if there's still time: generic endings,
the habit of listing three things, and paragraphs all the same length.
Now Indonesian, which is what shows up most in theses.
"Seiring perkembangan zaman" (as times move on): instead, state what changed,
when, and where.
"Tidak dapat dipungkiri" (it cannot be denied): delete it and write the claim
and its evidence.
"Makes a significant contribution": name the contribution.
"Comprehensively": say exactly what is covered.
"Not only, but also": use it only when there is a real contrast.
Here's a small example.
Before: "It cannot be denied that social media plays a very
important role and makes a significant contribution to students'
academic achievement."
After: "Social media matters for students and contributes
significantly to their academic achievement."
The sentence gets shorter, but the claim stays just as strong.
No new findings, no extra numbers.
Only the empty opening is gone.
Now the gaps are easy to see.
What role?
According to whom?
You have to fill both yourself, from your own reading.
This skill has three modes.
Rewrite, the default: findings are listed, the text is rewritten,
then the changes are summarised.
Detect: it only flags, and changes nothing.
Edit: it fixes the file directly, only where there's a problem.
If your draft is finished and needs tidying, use rewrite.
If you want to know first which parts feel like AI,
use detect.
Just type: flag only, don't change anything.
If your lecturer asks for a small revision, detect first,
then rewrite at the lightest intensity.
You can also tune the result.
It's optional, but very helpful.
Context sets the type of writing.
There are twelve, such as thesis, journal for articles,
or methodology for a methods chapter.
The more academic it is, the more strictly numbers, terms,
and citations are protected.
Intensity sets how much gets changed.
There are four: minimal, light, moderate, and heavy.
The default is light.
Heavy changes a lot, and can make your writing stop sounding like
you.
One more that's rarely used but handy:
author sample.
Paste two or three paragraphs you wrote yourself,
and Claude follows your sentence length, word choice,
and the way you move between ideas.
For a thesis, the skill knows each chapter has its own rules.
Chapter 1 keeps the flow from phenomenon, problem, evidence,
research gap, to urgency.
Chapter 2 separates definitions, theory, findings, and synthesis.
Chapter 3 puts precision first, so formulas, samples,
and procedures are left alone.
Chapter 4 protects the numbers and separates results from discussion.
Chapter 5 makes sure conclusions come from the findings.
At the end you can get a status report marked pass or review.
If the claim-certainty status says review,
check whether a "may" turned into a certainty.
Installing it is short, and I'm on a free account.
Open Settings, go to Capabilities, then turn on Code execution and file
creation.
After that, upload the skill's ZIP file on the skills page,
and make sure it's switched on.
To call it, type a slash and then the skill name.
Now the practice, from zero.
How to upload a skill, and build from title to Chapter 1,
that tutorial is already on this channel.
The link is in the description.
I call the title generator skill, then fill in the details:
business management, quantitative, the object is Kopi Fore,
in Greater Jakarta, with Gen Z respondents who often buy at Fore.
I ask for five titles that aren't run-of-the-mill.
The more complete your input, the more usable the result.
Claude looks for data first, then gives five titles with what sets each apart,
how hard it is, and its challenges.
I pick number three, about gamification and personalisation in the Fore app
and their effect on customer engagement and repeat buying.
Next, Chapter 1.
I call problem master and ask for eight pages in a Word file.
It finds data for each variable, makes charts,
then builds the document, plus two pages of references.
The part people often skip is under the result.
Claude writes five things you need to follow up.
Two data points still empty, one that isn't specific to Indonesia,
an unverified journal ranking, a research gap based only
on an early search, and one source with no year.
Copy it straight into your thesis and these five problems come along.
Now let's check it.
I open ZeroGPT, upload that Word file, and press detect.
The result is sixty-seven percent.
Yellow sentences are the ones suspected of being written by AI.
One note: on a free ZeroGPT account, only the first 15,000
characters are checked, so this number covers the start of the document.
Back to Claude, in the same chat.
I call AI detection reducer and type the instruction.
Rewrite at moderate intensity.
Do not add or remove data, numbers,
citations, or claims.
Keep the paragraph order.
Give the final version as a PDF.
The result: Claude changed only seventeen spots.
Repetitive connecting words were removed.
Empty emphasis, like "really really", was deleted.
"Not this but that" sentences became direct ones.
It also fixed one awkward part: a sentence named two things,
but what followed read as if there were a third.
Most paragraphs weren't touched.
And according to Claude's report, every number and citation was checked
and none changed.
Now I check the final file again on ZeroGPT.
The result is 5.6 percent.
The label changed to "most likely human written".
A few sentences are still yellow, and that's normal.
For the full picture, the file I uploaded before was
Word, while the after file was a PDF.
Format can affect the score too, so don't assume the whole drop
came from the skill.
I need to be honest here.
This skill only reduces.
There's no guarantee, and I don't claim it can reach zero percent.
If you see a creator or anyone promoting an AI-reducing skill
with a promise of guaranteed zero percent, they're selling something.
The reason: not every piece of research is the same.
Topics differ, data differ, writing styles differ,
and detectors differ too.
What worked on my Chapter 1 may not give the same number on
yours.
Every AI detector is also different.
They judge differently, so the same text can score
low on ZeroGPT but high on another detector.
In this video I only tested on ZeroGPT.
If your campus uses a particular detector, its result is the one to
watch, and don't treat a number from one site as final.
So treat this skill as a tool to tidy your writing,
then check the result yourself.
If your score is still high, copy only the yellow sentences,
then ask Claude to fix just those without changing meaning,
numbers, or citations.
One or two rounds is enough.
After that, better rewrite the paragraph yourself.
Before you use that file, do these.
One, fill in the missing data.
Two, open every source and make sure it says what you quote.
Three, compare the numbers in the old and new versions.
Four, read it aloud, and replace sentences that don't sound like
the way you explain things.
Five, follow your campus rules on using AI,
including whether you must declare it.
ZeroGPT's own page says its results must not be used
to punish students.
Detectors can be wrong.
If you want the same skill I used in this video,
you can buy ResearchQ's AI Detection Reducer through the link in the
description.
What you get is a ready-to-use guide for Claude:
three modes, Indonesian pattern checks, rules for each thesis chapter,
and protection for numbers and citations.
You don't need to type long instructions over and over.
Upload once, then call it any time.
Yes, I'm selling something too.
The difference is I don't promise zero percent.
What I offer is a tool to make your revision better focused.
The order: write a clear title, draft Chapter 1,
check, rewrite with firm limits, check again,
then review it yourself.
The skill is at the link in the description.
Subscribe to NotYourLecture, and tell me in the comments:
which AI sentence do you run into most?"""

MS = """Enam puluh tujuh peratus dikesan sebagai AI.
Selepas sekali tulis semula, tinggal 5.6 peratus.
Ujiannya di ZeroGPT, guna Bab 1 yang sama.
Tapi jangan cepat percaya angka itu.
Saya tunjukkan caranya, apa yang diubah, dan kenapa hasil anda boleh berbeza.
Cuba perhatikan ayat seperti ini.
"Dalam era digital yang semakin berkembang."
"Memainkan peranan yang sangat penting."
Anda pasti pernah baca, mungkin pernah tulis juga.
Bunyinya akademik, tapi isinya hampir kosong.
Peranan apa?
Penting kepada siapa?
Mana buktinya?
Pola begini cuma tanda, belum bukti.
Manusia pun boleh menulis begitu, apalagi kalau kejar tarikh akhir.
Jadi tujuan kita membaiki tulisan, supaya jelas dan sedap dibaca.
Skill yang saya guna bernama AI Detection Reducer,
daripada ResearchQ.
Skill ialah panduan yang anda serahkan kepada Claude,
supaya satu jenis tugas dibuat dengan cara yang sama setiap kali.
Yang paling penting ialah senarai perkara yang tidak boleh berubah:
angka, sitasi, nama pemboleh ubah, hasil statistik,
dan tahap keyakinan dakwaan.
Kalau asalnya kata "boleh meningkatkan", hasilnya tidak boleh jadi
"meningkatkan".
Skill ini dibangunkan daripada projek terbuka avoid-ai-writing,
karya Conor Bronsdon.
Cara kerjanya ada empat langkah.
Pertama, tampal teks atau muat naik fail.
Kedua, Claude mengaudit: setiap pola yang berbunyi AI ditanda,
lengkap dengan tahap keterukannya.
Ketiga, ia menulis semula mengikut jenis tulisan dan gaya yang anda mahu.
Keempat, hasilnya dibaca sekali lagi untuk menangkap pola yang masih
tertinggal.
Jadi yang anda guna ialah versi selepas semakan kedua,
bukan versi pertama.
Untuk kosa kata, ada tahapnya.
Perkataan tertentu sentiasa ditanda, contohnya delve,
robust, atau leverage dalam tulisan bahasa Inggeris.
Perkataan lain ditanda hanya kalau berkumpul dalam satu perenggan.
Ada juga perkataan biasa, seperti signifikan atau berkesan,
yang jadi masalah kalau terlalu padat.
Untuk susunan tulisan, ada tiga tahap.
P0 mesti dibaiki segera: sisa perbualan chatbot,
"para pakar percaya" tanpa nama pakar, atau bahagian kosong
yang terlupa diisi.
P1 dibaiki sebelum dihantar: pembukaan klise,
huruf tebal di sana sini, dan kata penegas yang kosong.
P2 kalau masih ada masa: penutup yang umum,
tabiat menyebut tiga perkara, dan perenggan yang sama panjang.
Sekarang bahasa Indonesia, yang paling kerap muncul dalam tesis.
"Seiring perkembangan zaman": ganti dengan menyebut perubahan apa,
bila, dan di mana.
"Tidak dapat dipungkiri bahawa": buang saja, terus tulis dakwaan dan
buktinya.
"Memberi sumbangan yang signifikan": nyatakan sumbangannya.
"Secara komprehensif": jelaskan apa yang diliputi.
"Bukan sahaja, tetapi juga": guna hanya kalau memang ada perbezaan.
Ini contoh kecil.
Sebelum: "Tidak dapat dipungkiri bahawa media sosial memainkan peranan
yang sangat penting dan memberi sumbangan signifikan kepada pencapaian
akademik pelajar."
Selepas: "Media sosial penting bagi pelajar dan menyumbang
secara signifikan kepada pencapaian akademik mereka."
Ayatnya jadi pendek, tapi dakwaannya sama kuat.
Tiada penemuan baharu, tiada angka tambahan.
Yang hilang cuma pembukaan yang kosong.
Sekarang kekurangannya jelas kelihatan.
Peranannya apa?
Sumbernya siapa?
Dua perkara itu anda kena isi sendiri daripada bacaan anda.
Skill ini ada tiga mod.
Rewrite, mod asal: penemuan disenaraikan, teks ditulis semula,
kemudian perubahannya diringkaskan.
Detect: hanya menanda, tidak mengubah apa-apa.
Edit: membaiki terus dalam fail, hanya pada bahagian bermasalah.
Kalau draf anda sudah siap dan mahu dikemaskan, guna rewrite.
Kalau mahu tahu dulu bahagian mana berbunyi AI,
guna detect.
Cukup taip: tanda sahaja, jangan ubah.
Kalau pensyarah cuma minta pembetulan kecil, detect dulu,
baru rewrite dengan intensiti paling ringan.
Anda juga boleh melaraskan hasilnya.
Tidak wajib, tapi sangat membantu.
Context menentukan jenis tulisan.
Ada dua belas, contohnya thesis untuk tesis, journal untuk artikel,
atau methodology untuk bab kaedah.
Semakin akademik jenisnya, semakin ketat angka, istilah,
dan sitasinya dijaga.
Intensity menentukan sebanyak mana yang diubah.
Ada empat: minimal, light, moderate, dan heavy.
Asalnya light.
Heavy mengubah banyak, dan boleh membuat tulisan anda tidak berbunyi seperti
anda.
Satu lagi yang jarang digunakan walhal berguna,
author sample.
Tampal dua atau tiga perenggan tulisan anda sendiri,
lalu Claude mengikut panjang ayat, pilihan kata,
dan cara anda berpindah idea.
Untuk tesis, skill ini tahu setiap bab ada peraturannya.
Bab 1 menjaga aliran daripada fenomena, masalah, bukti,
jurang kajian, hingga kepentingan.
Bab 2 memisahkan definisi, teori, penemuan, dan sintesis.
Bab 3 mengutamakan ketepatan, jadi rumus, sampel,
dan prosedur tidak diusik.
Bab 4 menjaga angka dan membezakan dapatan daripada perbincangan.
Bab 5 memastikan kesimpulan lahir daripada dapatan.
Di akhirnya, anda boleh dapat laporan status berisi pass atau review.
Kalau tahap keyakinan dakwaan berstatus review,
periksa sama ada perkataan "mungkin" sudah jadi pasti.
Cara memasangnya ringkas, dan saya guna akaun percuma.
Buka Settings, masuk Capabilities, kemudian hidupkan Code execution and file
creation.
Selepas itu muat naik fail ZIP skill di halaman skills,
dan pastikan butangnya aktif.
Untuk memanggilnya, taip garis miring dan nama skill.
Sekarang praktiknya, dari kosong.
Cara muat naik skill, dan menyusun dari tajuk hingga Bab 1,
tutorialnya sudah ada di saluran ini.
Pautannya di ruangan penerangan.
Saya panggil skill penjana tajuk, lalu isi butirannya:
pengurusan perniagaan, kuantitatif, objeknya Kopi Fore,
di Jabodetabek, respondennya Gen Z yang kerap membeli di Fore.
Saya minta lima tajuk yang tidak biasa.
Semakin lengkap isian anda, semakin boleh diguna hasilnya.
Claude cari data dulu, lalu beri lima tajuk berserta pembezanya,
tahap kesukaran, dan cabarannya.
Saya pilih nombor tiga, tentang gamifikasi dan pemperibadian aplikasi Fore
terhadap penglibatan pelanggan dan tabiat membeli semula.
Teruskan ke Bab 1.
Saya panggil problem master, minta lapan halaman dalam fail Word.
Ia mencari data setiap pemboleh ubah, membuat graf,
lalu menyusun dokumennya, ditambah dua halaman senarai rujukan.
Bahagian yang sering dilangkau ada di bawah hasilnya.
Claude menulis lima perkara yang perlu disusuli.
Ada dua data masih kosong, satu data yang bukan khusus Indonesia,
kedudukan jurnal yang belum disahkan, jurang kajian daripada
carian awal, dan satu sumber tanpa tahun.
Kalau terus disalin ke tesis, lima masalah ini ikut masuk.
Sekarang kita semak.
Saya buka ZeroGPT, muat naik fail Word tadi, lalu tekan detect.
Hasilnya enam puluh tujuh peratus.
Ayat berwarna kuning ialah yang disyaki ditulis AI.
Satu catatan: akaun percuma ZeroGPT hanya memeriksa 15,000
aksara pertama, jadi angka ini mewakili bahagian awal dokumen.
Kembali ke Claude, dalam sembang yang sama.
Saya panggil AI detection reducer, lalu taip arahannya.
Rewrite dengan intensiti moderate.
Jangan tambah atau buang data, angka,
sitasi, dan dakwaan.
Kekalkan susunan perenggan.
Berikan versi akhir dalam PDF.
Hasilnya, Claude cuma mengubah tujuh belas tempat.
Kata hubung yang berulang dibuang.
Penegasan kosong seperti "betul-betul" dipadam.
Ayat "bukan ini tetapi itu" disusun jadi ayat terus.
Ia juga mengemaskan satu bahagian janggal: ayatnya menyebut dua perkara,
tapi selepasnya terbaca seperti ada perkara ketiga.
Kebanyakan perenggan tidak disentuh.
Dan menurut laporan Claude, semua angka dan sitasi sudah dipadankan,
tiada yang berubah.
Sekarang fail akhirnya saya semak lagi di ZeroGPT.
Hasilnya 5.6 peratus.
Keterangannya berubah jadi kemungkinan besar ditulis manusia.
Masih ada beberapa ayat kuning, dan itu biasa.
Supaya gambarannya lengkap, fail sebelum saya muat naik dalam bentuk
Word, manakala fail selepas dalam bentuk PDF.
Format boleh turut mempengaruhi skor, jadi jangan anggap semua penurunan
datang daripada skill.
Saya perlu jujur di sini.
Skill ini hanya mengurangkan.
Tiada jaminan, dan saya tidak mendakwa boleh sampai sifar peratus.
Kalau anda nampak kreator atau sesiapa mempromosikan skill pengurang AI
dengan janji pasti sifar peratus, dia sedang berjualan.
Sebabnya, tidak semua kajian itu sama.
Topiknya berbeza, datanya berbeza, gaya tulisnya berbeza,
dan pengesannya juga berbeza.
Cara yang berjaya pada Bab 1 saya belum tentu memberi angka sama pada
milik anda.
Setiap pengesan AI juga berbeza.
Cara mereka menilai tidak sama, jadi teks yang sama boleh dapat skor
rendah di ZeroGPT, tapi tinggi di pengesan lain.
Dalam video ini saya hanya uji di ZeroGPT.
Kalau kampus anda guna pengesan tertentu, hasil di sana yang perlu anda
perhatikan, dan jangan anggap angka satu laman sebagai muktamad.
Jadi anggap skill ini alat bantu untuk mengemaskan tulisan,
kemudian semak sendiri hasilnya.
Kalau skornya masih tinggi, salin hanya ayat yang kuning,
lalu minta Claude membaiki ayat itu sahaja tanpa mengubah makna,
angka, atau sitasi.
Cukup satu atau dua pusingan.
Selepas itu lebih baik anda tulis semula sendiri perenggannya.
Sebelum fail itu digunakan, buat ini.
Satu, isi data yang masih kosong.
Dua, buka setiap sumber dan pastikan isinya sama dengan petikan anda.
Tiga, bandingkan angka versi lama dan versi baharu.
Empat, baca kuat-kuat, dan ganti ayat yang tidak berbunyi seperti
cara anda menerangkan.
Lima, ikut peraturan kampus tentang penggunaan AI,
termasuk kalau anda perlu mengisytiharkannya.
Halaman ZeroGPT sendiri menulis bahawa hasilnya tidak boleh digunakan
untuk menghukum pelajar.
Pengesan boleh silap.
Kalau mahu skill yang sama seperti dalam video ini,
AI Detection Reducer buatan ResearchQ boleh dibeli melalui pautan di
ruangan penerangan.
Yang anda dapat ialah panduan sedia guna untuk Claude:
tiga mod, semakan pola bahasa Indonesia, peraturan khusus setiap bab tesis,
serta penjagaan angka dan sitasi.
Anda tidak perlu menaip arahan panjang berulang kali.
Muat naik sekali, lalu panggil bila-bila masa.
Ya, saya juga berjualan.
Bezanya, saya tidak menjanjikan sifar peratus.
Yang saya tawarkan ialah alat bantu supaya pembetulan anda lebih terarah.
Urutannya: buat tajuk yang jelas, susun Bab 1,
semak, rewrite dengan batasan tegas, semak lagi,
lalu periksa sendiri.
Skillnya ada di pautan penerangan.
Langgan NotYourLecture, dan tulis di komen:
ayat AI apa yang paling kerap anda temui?"""

src, out = sys.argv[1], sys.argv[2]
times = re.findall(r'^(\d\d:\d\d:\d\d,\d{3} --> \d\d:\d\d:\d\d,\d{3})', open(src, encoding='utf-8').read(), re.M)
for code, text in (('en', EN), ('ms', MS)):
    lines = text.split('\n')
    assert len(lines) == len(times), (code, len(lines), len(times))
    blocks = [f'{i}\n{t}\n' + (s if len(s) <= 50 else textwrap.fill(s, max(50, len(s) // 2 + 8), break_on_hyphens=False)) for i, (t, s) in enumerate(zip(times, lines), 1)]
    open(f'{out}/ai-detection-reducer_{code}.srt', 'w', encoding='utf-8').write('\n\n'.join(blocks) + '\n')
    print(code, len(blocks))
