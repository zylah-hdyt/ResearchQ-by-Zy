// Timings = from the real VO (assets/vo/vo_full.wav, 55.63 s). phr = [absStart, absEnd, "phrase"] per spoken phrase
// (phrase boundaries from silence detection; words inside a phrase are spread by syllable weight).
window.SPEC = {
  fps: 30, w: 1080, h: 1920, watermark: "@researchq.id", cropTop: 165, total: 58.7,
  beats: [
    { id: 1, start: 0.0, end: 4.22, type: "hook2", asset: "assets/cap01b_hook_1012.png", ratio: 978/2024, pill: "GitHub", mascot: "n_present",
      phr: [[0.0, 3.85, "Ada 1 skill yang berguna banget untuk riset dan ini GRATIS!"]],
      lines: [
        { words: [["Ada",0],["1",1],["skill",1],["yang",0]], size: 64 },
        { words: [["berguna",0],["banget",1]], size: 64 },
        { words: [["untuk",0],["riset",1],["dan",0],["ini",0]], size: 64 },
        { words: [["GRATIS!",1]], size: 104, align: "right" }
      ] },
    { id: 2, start: 4.22, end: 9.15, type: "phone", clips: [["assets/rec/rec1.mp4", 3.0, 8.0]],
      phr: [[4.22, 6.17, "*Namanya Academic Research Skills,*"], [6.48, 8.77, "udah dibintangin *61 ribu* orang di GitHub."]] },
    { id: 3, start: 9.15, end: 14.44, type: "card", asset: "assets/cap06_showcase.png",
      phr: [[9.15, 10.40, "Alurnya: *riset,*"], [10.65, 11.97, "*nulis, review,*"], [12.31, 12.77, "*revisi,*"], [13.05, 14.02, "sampai *finalisasi.*"]] },
    { id: 4, start: 14.44, end: 21.34, type: "card", asset: "assets/cap04_features.png",
      phr: [[14.44, 15.34, "Isinya *lima skill:*"], [15.74, 17.53, "Deep Research, Academic Paper,"], [17.94, 18.50, "Reviewer,"], [18.91, 20.97, "Pipeline, dan SR-Screener."]] },
    { id: 5, start: 21.34, end: 27.42, type: "card", asset: "assets/cap07_copilot_quote.png", mascot: "n_idea",
      phr: [[21.34, 22.15, "Bukan *autopilot.*"], [22.49, 23.49, "AI-nya *copilot,*"], [23.86, 25.33, "tiap tahap minta *konfirmasi* kamu."], [25.71, 27.03, "Ada pengecekan referensi juga."]] },
    { id: 6, start: 27.42, end: 34.55, type: "search", query: "Academic Research Skills GitHub", typeAt: 1.95, cps: 10.5,
      phr: [[27.42, 28.37, "Cara dapetinnya gampang."], [28.78, 32.33, "*Open Google:* Cukup Ketik *Academic Research Skills GitHub.*"], [32.73, 34.16, "Bisa dari *HP* or *Laptop* kamu!"]] },
    { id: 7, start: 34.55, end: 40.29, type: "phone", clips: [["assets/rec/rec2.mp4", 1.2, 3.4], ["assets/rec/rec2.mp4", 9.0, 12.6]],
      phr: [[34.55, 38.09, "*Salin* link repo-nya, *tempel* ke Claude Code atau Claude chat kamu,"], [38.36, 39.90, "terus minta Claude *pasang* skill-nya."]] },
    { id: 8, start: 40.29, end: 45.79, type: "phone", clips: [["assets/rec/rec3.mp4", 0.3, 3.5], ["assets/rec/rec3.mp4", 10.0, 12.4]],
      phr: [[40.29, 42.96, "Setelah terinstall kamu tinggal pencet *Save skill*"], [43.23, 45.42, "dan skill akan *tersimpan langsung* di Claude kamu."]] },
    { id: 9, start: 45.79, end: 50.46, type: "card", asset: "assets/cap08_setup_free_skills.png",
      phr: [[45.79, 48.36, "Faktanya ini nggak harus Claude *berbayar.*"], [48.73, 50.07, "*Akun gratis* juga bisa!"]] },
    { id: 10, start: 50.46, end: 55.63, type: "cta", mascot: "n_wink",
      phr: [[50.46, 55.63, "*Save* video ini dan *follow* akun ini biar kamu dapat update menarik soal *AI research* lainnya."]] },
    { id: 11, start: 55.63, end: 58.7, type: "follow" }
  ]
};
