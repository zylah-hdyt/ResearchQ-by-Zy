window.SPEC = {
  fps: 30, w: 1080, h: 1920, watermark: "@researchq.id", cropTop: 165,
  beats: [
    { id: 1, start: 0.0, end: 4.0, type: "hook2", clips: [["assets/rec/rec1.mp4", 1.0, 5.0]], pill: "GitHub", mascot: "n_present",
      lines: [
        { words: [["Ada",0],["1",1],["skill",1],["yang",0]], size: 64 },
        { words: [["berguna",0],["banget",1]], size: 64 },
        { words: [["untuk",0],["riset",1],["dan",0],["ini",0]], size: 64 },
        { words: [["GRATIS!",1]], size: 104, align: "right" }
      ] },
    { id: 2, start: 4.0, end: 11.0, type: "phone", clips: [["assets/rec/rec1.mp4", 3.0, 9.7]],
      text: "Namanya *Academic Research Skills,* udah dibintangin *61 ribu* orang di GitHub. Alurnya: *riset, nulis, review, revisi,* sampai *finalisasi.*" },
    { id: 3, start: 11.0, end: 15.5, type: "card", asset: "assets/cap04_features.png",
      text: "Isinya *lima skill:* Deep Research, Academic Paper, Reviewer, Pipeline, dan SR-Screener." },
    { id: 4, start: 15.5, end: 21.0, type: "card", asset: "assets/cap07_copilot_quote.png", mascot: "n_idea",
      text: "Bukan *autopilot.* AI-nya *copilot,* tiap tahap minta *konfirmasi* kamu. Ada pengecekan referensi juga." },
    { id: 5, start: 21.0, end: 27.5, type: "search",
      text: "Cara dapetinnya gampang. *Open Google:* Cukup Ketik *Academic Research Skills GitHub.* Bisa dari *HP* or *Laptop* kamu!", query: "Academic Research Skills GitHub" },
    { id: 6, start: 27.5, end: 34.0, type: "phone", clips: [["assets/rec/rec2.mp4", 1.2, 3.4], ["assets/rec/rec2.mp4", 9.0, 13.5]],
      text: "*Salin* link repo-nya, *tempel* ke Claude Code atau Claude chat kamu, terus minta Claude *pasang* skill-nya." },
    { id: 7, start: 34.0, end: 41.0, type: "phone", clips: [["assets/rec/rec3.mp4", 0.3, 4.0], ["assets/rec/rec3.mp4", 10.0, 13.0]],
      text: "Setelah terinstall kamu Tinggal pencet *Save skill* dan skill akan *tersimpan langsung* di Claude kamu." },
    { id: 8, start: 41.0, end: 47.0, type: "card", asset: "assets/cap08_setup_free_skills.png",
      text: "Faktanya ini nggak harus Claude *berbayar.* *Akun gratis* juga bisa!" },
    { id: 9, start: 47.0, end: 56.5, type: "cta", mascot: "n_wink",
      text: "*Save* video ini dan *follow* akun ini biar kamu dapat update menarik soal *AI research* lainnya." },
    { id: 10, start: 56.5, end: 60.0, type: "follow" }
  ]
};
