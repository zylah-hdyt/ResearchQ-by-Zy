# Apply ASR corrections (terms the narration actually says) and write transcript.txt with timestamps.
# Usage: python3 fix_transcript.py words_raw.json transcript.txt
import json, re, sys
FIX = [(r"PLS [Aa]lgoritm", "PLS Algorithm"), (r"Smart PLS", "SmartPLS"), (r"\bSEM PLS\b", "SEM-PLS"),
       (r"\bSEMPLS\b", "SEM-PLS"), (r"\bvariable\b", "variabel"), (r"antar variable", "antarvariabel"),
       (r"variable latens", "variabel laten"), (r"indikator reliability", "Indicator Reliability"),
       (r"\bAV\b", "AVE"), (r"Cronbox Alpha", "Cronbach's Alpha"), (r"Rho Underscore A", "rho_A"),
       (r"Rho A", "rho_A"), (r"mirik", "mirip"), (r"varian seindikator-indikatornya", "varians indikator-indikatornya"),
       (r"Diskriminan Validity", "Discriminant Validity"), (r"Heterothreat Monothreat Ratio", "Heterotrait-Monotrait Ratio"),
       (r"autor model evaluasi", "Outer Model dievaluasi"), (r"FX Size", "Effect Size"), (r"\bMAI\b", "MAE"),
       (r"\bHire\b|\bHerr\b", "Hair"), (r"BAP4", "BAB 4"), (r"utala", "utama"), (r"\bZao\b", "Zhao"),
       (r"potokan", "patokan"), (r"dari 0 sampai", "dari nol sampai"), (r"CB SEM", "CB-SEM"),
       (r"PLS SEM", "PLS-SEM"), (r"PLS Predict", "PLSpredict"), (r"Collinearity Statistic\b", "Collinearity Statistics"),
       (r"\bcalculate\b", "Calculate"), (r"R²", "R-Square"), (r"F²", "F-Square"), (r"Q² Predict", "Q-Square predict"),
       (r"t-statistik", "t-statistic"), (r"Rho_A", "rho_A")]
d = json.load(open(sys.argv[1]))
out = []
for s in d["segments"]:
    t = s["text"]
    for a, b in FIX:
        t = re.sub(a, b, t)
    out.append("[%d:%05.2f] %s" % (s["start"] // 60, s["start"] % 60, t))
open(sys.argv[2], "w").write("\n".join(out) + "\n")
