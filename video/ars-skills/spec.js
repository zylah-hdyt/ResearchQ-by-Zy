window.SPEC = {
  fps: 30, w: 1080, h: 1920, watermark: "@researchq.id",
  beats: [
    { id: 1, start: 0.0, end: 4.0, type: "hook2", asset: "assets/rec/rec1_t1.png", aspect: [1290,2666], cropTop: 165, pill: "GitHub", mascot: "n_present",
      lines: [
        { words: [["Ada",0],["1",1],["skill",1],["yang",0]], size: 64 },
        { words: [["berguna",0],["banget",1]], size: 64 },
        { words: [["untuk",0],["riset",1],["dan",0],["ini",0]], size: 64 },
        { words: [["GRATIS!",1]], size: 104, align: "right" }
      ] },
    { id: 2, start: 4.0, end: 11.0, type: "phone", asset: "assets/rec/rec1.mp4", clip: [3.0, 9.0] },
    { id: 3, start: 11.0, end: 15.5, type: "card", asset: "assets/cap04_features.png" },
    { id: 4, start: 15.5, end: 21.0, type: "checks", asset: "assets/cap07_copilot_quote.png", mascot: "n_idea" },
    { id: 5, start: 21.0, end: 26.5, type: "search-anim", text: "Academic Research Skills GitHub", note: "animasi ketik saja (permintaan user), bukan klaim hasil Google" },
    { id: 6, start: 26.5, end: 33.0, type: "phone-cut", clips: [["assets/rec/rec2.mp4", 1.2, 3.4], ["assets/rec/rec2.mp4", 9.0, 13.5]] },
    { id: 7, start: 33.0, end: 35.5, type: "phone", asset: "assets/rec/rec3.mp4", clip: [0.0, 12.0], note: "Save skill -> Saved (dipercepat)" },
    { id: 8, start: 35.5, end: 39.0, type: "card", asset: "assets/cap02_install30.png" },
    { id: 9, start: 39.0, end: 48.5, type: "card", asset: "assets/cap08_setup_free_skills.png" },
    { id: 10, start: 48.5, end: 56.5, type: "cta", mascot: "n_wink" },
    { id: 11, start: 56.5, end: 60.0, type: "follow" }
  ]
};
