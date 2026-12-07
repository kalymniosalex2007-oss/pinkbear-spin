/* ΕΠΕΞΕΡΓΑΣΙΑ ΤΡΟΧΟΥ: άλλαξε μόνο αυτό το αρχείο. Τα δώρα παρακάτω είναι ΔΕΙΓΜΑΤΑ.
   label  = κείμενο στον τροχό (κράτα το σύντομο)
   weight = πιθανότητα (μεγαλύτερος αριθμός = κερδίζει πιο συχνά)
   win    = false για "Ξανά τύχη" (χωρίς δώρο)
   Βάλε 6 έως 10 φέτες. */
window.SPIN_CONFIG={
  oncePerDay:true,   // true = μία περιστροφή ανά κινητό την ημέρα, false = απεριόριστα
  prizes:[
    {label:"Δωρεάν Espresso",weight:10,win:true},
    {label:"Cookie δώρο",weight:10,win:true},
    {label:"Ξανά τύχη",weight:25,win:false},
    {label:"-10% έκπτωση",weight:15,win:true},
    {label:"Σιρόπι δώρο",weight:10,win:true},
    {label:"Ξανά τύχη",weight:25,win:false},
    {label:"Δωρεάν Φραπέ",weight:5,win:true},
    {label:"Σαντιγί δώρο",weight:10,win:true}
  ]
};
