// ===== qcm.js : les questions + les pages "cours" et "QCM" =====
// Pour ajouter une question : copie un bloc { id:..., texte:..., options:[...] } dans "questions".
// Pour ajouter un cours (partie) : copie un bloc { id:..., titre:..., questions:[...] } dans "cours".
const MODULES_QCM = {
  "Anatomie 1": { id:"anat1", couleur:"#ef4444", cours:[
    { id:"cage-thoracique", titre:"Cage thoracique", questions:[
      { id:"q1", texte:"Quel est le nom de la bifurcation trachéale ?", options:[
        { t:"Le hile pulmonaire", ok:false, exp:"Zone de la face médiastinale du poumon où entrent et sortent la bronche, les vaisseaux et les nerfs." },
        { t:"Le tronc intermédiaire", ok:false, exp:"Portion de la bronche principale droite située après la bronche lobaire supérieure." },
        { t:"La fourchette trachéale", ok:false, exp:"Ce terme ne désigne pas la bifurcation de la trachée." },
        { t:"La carène", ok:true, exp:"Éperon situé à la division de la trachée en deux bronches principales, vers T4-T5." },
        { t:"L’isthme", ok:false, exp:"Désigne un rétrécissement (par exemple l’isthme de la thyroïde), pas la bifurcation trachéale." }
      ]}
    ,{ id:"appareil-respiratoire", titre:"Appareil respiratoire", questions:[
      { id:"q2", texte:"À quel niveau se projette la trachée en arrière ?", options:[
        { t:"De C4 à Th2.", ok:false, exp:"" },
        { t:"De C5 à Th3.", ok:false, exp:"" },
        { t:"De C6 à Th5.", ok:true, exp:"La trachée s'étend de C6 (bord inférieur du cartilage cricoïde) jusqu'à Th4-Th5 (carène)." },
        { t:"De T1 à Th6.", ok:false, exp:"" },
        { t:"De C7 à Th5.", ok:false, exp:"" }
      ]},
      { id:"q3", texte:"La bronche principale gauche se divise en :", options:[
        { t:"Trois bronches lobaires", ok:false, exp:"C'est la bronche principale droite qui donne 3 bronches lobaires." },
        { t:"Bronche culminale et lingulaire", ok:false, exp:"C'est la bronche lobaire supérieure gauche qui se divise ainsi." },
        { t:"En deux bronches lobaires", ok:true, exp:"Lobaire supérieure gauche et lobaire inférieure gauche." },
        { t:"En trois bronches segmentaires", ok:false, exp:"" },
        { t:"En deux bronches lobulaires", ok:false, exp:"" }
      ]},
      { id:"q4", texte:"Cette question concerne la trachée.", options:[
        { t:"Commence en regard de C6 (6ème vertèbre cervicale)", ok:true, exp:"" },
        { t:"A un trajet oblique vers le bas et vers l'avant.", ok:false, exp:"Son trajet est oblique vers le bas et vers l'arrière." },
        { t:"Se termine au niveau de Th4 (4ème vertèbre thoracique)", ok:false, exp:"Dans votre cours FMPC/FMPS, la bifurcation est retenue en Th5 (parfois Th4-Th5)." },
        { t:"Sa partie centrale s'appelle lumière trachéale", ok:true, exp:"" },
        { t:"Elle se termine en donnant les deux bronches lobaires.", ok:false, exp:"Elle donne les deux bronches principales (souches)." }
      ]},
      { id:"q5", texte:"Le lobe moyen :", options:[
        { t:"Est situé au niveau du poumon droit", ok:true, exp:"" },
        { t:"Est ventilé par la bronche culminale", ok:false, exp:"La bronche culminale appartient au lobe supérieur gauche." },
        { t:"Comprend trois segments", ok:false, exp:"Il comprend 2 segments." },
        { t:"Comprend un segment latéral et un autre médial", ok:true, exp:"" },
        { t:"Est ventilé par la bronche lingulaire", ok:false, exp:"" }
      ]},
      { id:"q6", texte:"La vascularisation fonctionnelle du poumon :", options:[
        { t:"Est assurée par l'artère pulmonaire", ok:true, exp:"" },
        { t:"Il existe deux artères pulmonaires par poumon", ok:false, exp:"Il existe une artère pulmonaire par poumon (droite et gauche)." },
        { t:"Le retour veineux est fait par les veines pulmonaires", ok:true, exp:"" },
        { t:"Le retour du sang de la circulation fonctionnelle se fait vers le cœur droit", ok:false, exp:"Les 4 veines pulmonaires se jettent dans l'atrium gauche." },
        { t:"S'anastomose avec la circulation nourricière", ok:true, exp:"" }
      ]},
      { id:"q7", texte:"Concernant la plèvre :", options:[
        { t:"Elle tapisse tout le poumon", ok:false, exp:"Elle s'interrompt au niveau du hile pulmonaire (ligne de réflexion)." },
        { t:"La plèvre pariétale est de nature fibreuse", ok:false, exp:"La plèvre est une membrane séreuse." },
        { t:"La plèvre viscérale s'enfonce dans les scissures interlobaires", ok:true, exp:"" },
        { t:"La plèvre médiastinale tapisse aussi les côtes et la colonne vertébrale", ok:false, exp:"C'est la plèvre costale qui tapisse les côtes et le rachis." },
        { t:"Le cul de sac costo-diaphragmatique est la zone la plus déclive.", ok:true, exp:"" }
      ]},
      { id:"q8", texte:"Le retour veineux de la circulation nourricière des poumons se fait :", options:[
        { t:"Vers la grande veine azygos pour le poumon droit.", ok:true, exp:"" },
        { t:"Vers le cœur gauche", ok:false, exp:"" },
        { t:"Par les veines pulmonaires", ok:false, exp:"" },
        { t:"Par l'hémi-azygos supérieure pour le poumon gauche", ok:true, exp:"" },
        { t:"Vers les veines jugulaires internes", ok:false, exp:"" }
      ]},
      { id:"q9", texte:"Au niveau du poumon gauche :", options:[
        { t:"La bronche principale gauche se divise en deux bronches lobaires", ok:true, exp:"" },
        { t:"La bronche lobaire supérieure gauche se divise en trois branches segmentaires", ok:false, exp:"Elle se divise en deux troncs : culminal et lingulaire." },
        { t:"La bronche lobaire inférieure donne deux branches segmentaires", ok:false, exp:"Elle donne 5 branches segmentaires." },
        { t:"La bronche lingulaire donne deux branches segmentaires", ok:true, exp:"Crâniale (supérieure) et caudale (inférieure)." },
        { t:"La bronche culminale se divise en trois branches segmentaires.", ok:true, exp:"Apicale, dorsale et ventrale." }
      ]},
      { id:"q10", texte:"Au niveau du poumon droit :", options:[
        { t:"La bronche principale se divise en deux branches lobaires", ok:false, exp:"Elle donne trois bronches lobaires (supérieure, moyenne, inférieure)." },
        { t:"La bronche lobaire supérieure droite se divise en trois branches segmentaires", ok:true, exp:"Apicale, dorsale et ventrale." },
        { t:"La bronche lobaire inférieure donne six branches segmentaires", ok:false, exp:"Elle donne cinq branches segmentaires." },
        { t:"La bronche lobaire moyenne se divise en deux branches segmentaires", ok:true, exp:"Latérale et médiale." },
        { t:"La bronche lobaire moyenne se divise en deux branches : culminale et lingulaire", ok:false, exp:"" }
      ]},
      { id:"q11", texte:"Le retour veineux de la circulation nourricière des poumons se fait vers :", options:[
        { t:"Le tronc veineux brachio-céphalique droit", ok:false, exp:"" },
        { t:"Le tronc veineux brachio-céphalique gauche", ok:false, exp:"" },
        { t:"Les veines pulmonaires", ok:false, exp:"" },
        { t:"Le système azygos", ok:true, exp:"" },
        { t:"Les veines intercostales", ok:false, exp:"" }
      ]},
      { id:"q12", texte:"Quel est l'aspect anatomique macroscopique du hile pulmonaire sur la face médiastinale du poumon droit ?", options:[
        { t:"Il est exclusivement rectiligne et vertical", ok:false, exp:"" },
        { t:"Il est en forme de raquette oblique vers le bas et vers l'arrière", ok:true, exp:"Raquette à grosse extrémité supérieure prolongée en bas par le ligament pulmonaire." },
        { t:"Il ne présente aucune empreinte vasculaire périphérique.", ok:false, exp:"" },
        { t:"Il est en forme de losange", ok:false, exp:"" },
        { t:"Il a une forme parfaitement étoilée", ok:false, exp:"" }
      ]},
      { id:"q13", texte:"Quelle scissure sépare précisément le lobe supérieur du lobe moyen au niveau du poumon droit ?", options:[
        { t:"La scissure oblique (grande scissure).", ok:false, exp:"" },
        { t:"La scissure azygos accessoire.", ok:false, exp:"" },
        { t:"La grande scissure verticale.", ok:false, exp:"" },
        { t:"La scissure horizontale (petite scissure).", ok:true, exp:"" },
        { t:"La scissure inter-segmentaire postérieure.", ok:false, exp:"" }
      ]},
      { id:"q14", texte:"Concernant la structure de la paroi trachéale, quelles sont les propositions exactes ?", options:[
        { t:"Elle est constituée d'anneaux cartilagineux complets.", ok:false, exp:"" },
        { t:"Les anneaux sont ouverts en avant.", ok:false, exp:"Ils sont ouverts en arrière." },
        { t:"Elle comporte entre 15 et 20 anneaux cartilagineux en forme de fer à cheval", ok:true, exp:"" },
        { t:"La partie postérieure est complétée par le muscle trachéal", ok:true, exp:"" },
        { t:"La muqueuse est formée par des pneumocytes I et pneumocytes II.", ok:false, exp:"Les pneumocytes tapissent les alvéoles pulmonaires." }
      ]},
      { id:"q15", texte:"La vascularisation nourricière du poumon provient de :", options:[
        { t:"L'artère pulmonaire", ok:false, exp:"" },
        { t:"Le tronc artériel brachio céphalique", ok:false, exp:"" },
        { t:"Les veines pulmonaires", ok:false, exp:"" },
        { t:"L'aorte thoracique", ok:true, exp:"Les artères bronchiques naissent de l'aorte thoracique descendante." },
        { t:"L'artère thoracique médiale.", ok:false, exp:"" }
      ]},
      { id:"q16", texte:"Cette question concerne les bronches principales :", options:[
        { t:"La bronche principale droite est plus longue que la bronche principale gauche", ok:false, exp:"La gauche est plus longue (5 cm) que la droite (2,5 cm)." },
        { t:"La bronche principale gauche est plus horizontale que la bronche droite", ok:true, exp:"" },
        { t:"Les deux bronches ont les mêmes rapports", ok:false, exp:"" },
        { t:"La bronche principale droite est plus large que la bronche principale gauche", ok:true, exp:"" },
        { t:"Les corps étrangers inhalés par l'enfant passent plus facilement dans la bronche gauche", ok:false, exp:"Ils passent plus facilement dans la bronche droite (plus verticale et plus large)." }
      ]},
      { id:"q17", texte:"Quels sont les rapports antérieurs de la trachée dans sa portion cervicale ?", options:[
        { t:"Les lobes latéraux de la glande thyroïde.", ok:false, exp:"Ce sont des rapports latéraux." },
        { t:"Le paquet vasculo-nerveux du cou (artère carotide commune, veine jugulaire interne, nerf vague).", ok:false, exp:"Rapport latéral." },
        { t:"L'isthme de la glande thyroïde", ok:true, exp:"" },
        { t:"Les veines thyroïdiennes inférieures", ok:true, exp:"" },
        { t:"Les deux aponévroses superficielle et moyenne.", ok:true, exp:"" }
      ]},
      { id:"q18", texte:"La bronche lobaire supérieure gauche :", options:[
        { t:"Donne trois branches segmentaires", ok:false, exp:"" },
        { t:"Donne cinq branches segmentaires", ok:false, exp:"" },
        { t:"Donne deux bronches lobaires", ok:false, exp:"" },
        { t:"Donne une bronche culminale et une bronche lingulaire", ok:true, exp:"" },
        { t:"Ventile le lobe supérieur gauche", ok:true, exp:"" }
      ]},
      { id:"q19", texte:"Quelle est la longueur moyenne de la trachée chez l'adulte ?", options:[
        { t:"Environ 6 - 8 cm.", ok:false, exp:"" },
        { t:"Environ 12 - 14 cm.", ok:true, exp:"" },
        { t:"Environ 20 cm.", ok:false, exp:"" },
        { t:"Environ 25 cm.", ok:false, exp:"" },
        { t:"Environ 3 cm.", ok:false, exp:"" }
      ]},
      { id:"q20", texte:"On appelle bronchiole un conduit aérien dont la paroi :", options:[
        { t:"Est identique à celle des branches segmentaires", ok:false, exp:"" },
        { t:"Contient des cartilages annulaires", ok:false, exp:"" },
        { t:"Se trouve en dehors du lobule", ok:false, exp:"" },
        { t:"Ne contient pas de cartilage", ok:true, exp:"" },
        { t:"Contient des fibres musculaires lisses involontaires", ok:true, exp:"" }
      ]},
      { id:"q21", texte:"Quelles sont les propositions justes ?", options:[
        { t:"Le début de la trachée est en regard de C6", ok:true, exp:"" },
        { t:"La trachée se termine au niveau de Th5", ok:true, exp:"" },
        { t:"La trachée a un trajet oblique vers le bas et vers l'avant", ok:false, exp:"Oblique vers le bas et l'arrière." },
        { t:"La trachée a les mêmes rapports au niveau cervical et thoracique", ok:false, exp:"" },
        { t:"La trachée se divise en deux bronches principales au niveau du médiastin.", ok:true, exp:"" }
      ]},
      { id:"q22", texte:"La vascularisation nourricière du poumon :", options:[
        { t:"Assurée par les deux artères pulmonaires", ok:false, exp:"" },
        { t:"Assurée par les artères bronchiques", ok:true, exp:"" },
        { t:"Les artères bronchiques proviennent de l'aorte ascendante", ok:false, exp:"De l'aorte thoracique descendante." },
        { t:"Le retour veineux est fait par les veines pulmonaires", ok:false, exp:"" },
        { t:"Les veines bronchiques se jettent dans le système azygos", ok:true, exp:"" }
      ]},
      { id:"q23", texte:"Cette question concerne le lobule :", options:[
        { t:"Il est situé dans le segment pulmonaire", ok:true, exp:"" },
        { t:"Il est vascularisé par une seule branche de l'artère pulmonaire", ok:true, exp:"" },
        { t:"Drainé par quatre veines pulmonaires", ok:false, exp:"" },
        { t:"Les veines lobulaires sont centrales", ok:false, exp:"Les veines lobulaires sont périphériques (interlobulaires)." },
        { t:"Les artères lobulaires se terminent à la surface des alvéoles par des capillaires", ok:true, exp:"" }
      ]},
      { id:"q24", texte:"Concernant la plèvre :", options:[
        { t:"Est une membrane séreuse", ok:true, exp:"" },
        { t:"Le feuillet viscéral entoure la paroi thoracique", ok:false, exp:"C'est le feuillet pariétal." },
        { t:"Le feuillet pariétal entoure le poumon", ok:false, exp:"C'est le feuillet viscéral." },
        { t:"Présente trois faces", ok:false, exp:"" },
        { t:"La cavité pleurale est virtuelle.", ok:true, exp:"" }
      ]},
      { id:"q25", texte:"Le pédicule pulmonaire fonctionnel droit comprend les éléments suivants :", options:[
        { t:"La bronche souche droite", ok:true, exp:"" },
        { t:"Les veines pulmonaires droites", ok:true, exp:"" },
        { t:"L'artère bronchique droite", ok:false, exp:"Fait partie du pédicule nourricier." },
        { t:"L'artère pulmonaire gauche", ok:false, exp:"" },
        { t:"La veine bronchique droite", ok:false, exp:"Fait partie du pédicule nourricier." }
      ]},
      { id:"q26", texte:"Les différentes parties du pharynx sont :", options:[
        { t:"Le cavum", ok:true, exp:"Ou nasopharynx / rhinopharynx." },
        { t:"Le pharynx antérieur", ok:false, exp:"" },
        { t:"L'oropharynx", ok:true, exp:"" },
        { t:"Le laryngopharynx", ok:true, exp:"Ou hypopharynx." },
        { t:"Le pharynx postérieur", ok:false, exp:"" }
      ]},
      { id:"q27", texte:"Cette question concerne le larynx :", options:[
        { t:"Situé en arrière de la langue et au-dessus de la trachée", ok:true, exp:"" },
        { t:"Formé par un squelette osseux et membraneux", ok:false, exp:"Squelette cartilagineux et membraneux." },
        { t:"Représente un lieu de passage de l'air et des aliments", ok:false, exp:"Uniquement de l'air (l'épiglotte protège les voies aériennes lors de la déglutition)." },
        { t:"Il permet la phonation", ok:true, exp:"" },
        { t:"Il permet la protection des voies aériennes inférieures", ok:true, exp:"" }
      ]},
      { id:"q28", texte:"Cette question concernant la trachée ; Quelles sont les propositions justes ?", options:[
        { t:"Commence en regard de C7 (7ème vertèbre cervicale)", ok:false, exp:"Commence en C6." },
        { t:"Se termine en regard de Th5 (5ème vertèbre thoracique)", ok:true, exp:"" },
        { t:"Occupe la partie postérieure au niveau du cou", ok:false, exp:"Elle est en avant de l'œsophage." },
        { t:"Sa division se fait au niveau de la carène", ok:true, exp:"" },
        { t:"La limite entre son segment cervical et thoracique est représentée par le bord supérieur du manubrium sternal", ok:true, exp:"" }
      ]},
      { id:"q29", texte:"Les rapports antérieurs de la trachée au niveau cervical sont :", options:[
        { t:"Le tronc veineux brachio-céphalique gauche", ok:false, exp:"Rapport thoracique." },
        { t:"Les deux lobes thyroïdiens", ok:false, exp:"Rapports latéraux." },
        { t:"L'isthme de la glande thyroïde", ok:true, exp:"" },
        { t:"Le cartilage cricoïde", ok:false, exp:"Situé au-dessus de la trachée." },
        { t:"Les aponévroses cervicales superficielle et moyenne", ok:true, exp:"" }
      ]},
      { id:"q30", texte:"Cette question concerne la trachée :", options:[
        { t:"La trachée est située entre le larynx en haut et les bronches principales en bas", ok:true, exp:"" },
        { t:"Les anneaux trachéaux sont en forme de fer à cheval ouverts en arrière.", ok:true, exp:"" },
        { t:"La sous-muqueuse est située entre cartilage trachéal et adventice", ok:false, exp:"La sous-muqueuse est en dedans du cartilage (sous la muqueuse)." },
        { t:"Entourée d'une membrane fibreuse appelée muqueuse trachéale", ok:false, exp:"La tunique externe est l'adventice." },
        { t:"La face interne est couverte par l'adventice", ok:false, exp:"La face interne est tapissée par la muqueuse respiratoire." }
      ]},
      { id:"q31", texte:"Les rapports droits de la trachée au niveau thoracique sont :", options:[
        { t:"La veine cave inférieure", ok:false, exp:"" },
        { t:"La veine cave supérieure", ok:true, exp:"" },
        { t:"Le nerf récurrent droit", ok:false, exp:"C'est le nerf vague droit (X) ; le nerf récurrent droit naît plus haut sous l'artère subclavière droite." },
        { t:"La crosse de la grande veine azygos", ok:true, exp:"" },
        { t:"La crosse de l'aorte", ok:false, exp:"La crosse de l'aorte est à gauche." }
      ]},
      { id:"q32", texte:"Cette question concerne les bronches principales :", options:[
        { t:"La bronche principale droite est plus longue que la bronche principale gauche", ok:false, exp:"" },
        { t:"La bronche principale droite est plus verticale que la bronche principale gauche", ok:true, exp:"" },
        { t:"La bronche principale gauche est plus large que la bronche principale droite", ok:false, exp:"" },
        { t:"La bronche principale gauche est plus horizontale que la bronche principale droite", ok:true, exp:"" },
        { t:"La bronche principale droite est plus large que la bronche principale gauche", ok:true, exp:"" }
      ]},
      { id:"q33", texte:"Cette question concerne les poumons :", options:[
        { t:"Le poumon droit est subdivisé par trois scissures", ok:false, exp:"Il possède deux scissures (oblique et horizontale)." },
        { t:"Le poumon droit comprend trois lobes", ok:true, exp:"" },
        { t:"Le poumon droit comprend le même nombre de segments que le poumon gauche", ok:true, exp:"10 segments à droite et 10 segments à gauche." },
        { t:"Le poumon gauche a moins de lobes que le poumon droit", ok:true, exp:"2 lobes à gauche contre 3 à droite." },
        { t:"Le poumon gauche comprend trois branches lobaires", ok:false, exp:"2 bronches lobaires à gauche." }
      ]},
      { id:"q34", texte:"Cette question concerne la division bronchique :", options:[
        { t:"La bronche lobaire supérieure droite se divise en trois branches segmentaires", ok:true, exp:"" },
        { t:"La bronche lobaire moyenne se divise en bronche culminale et lingulaire", ok:false, exp:"C'est la lobaire supérieure gauche." },
        { t:"La bronche principale gauche se divise en deux bronches lobaires", ok:true, exp:"" },
        { t:"La bronche lobaire inférieure droite et gauche se divisent en cinq branches segmentaires", ok:true, exp:"" },
        { t:"La bronche lingulaire se divise en trois branches segmentaires", ok:false, exp:"En deux branches segmentaires." }
      ]},
      { id:"q35", texte:"Cette question concerne le lobule :", options:[
        { t:"Le lobule représente l'unité anatomique du poumon", ok:true, exp:"" },
        { t:"Le lobule représente l'unité fonctionnelle du poumon", ok:true, exp:"" },
        { t:"Le lobule est ventilé par une bronche lobaire", ok:false, exp:"Par une bronchiole intralobulaire / terminale." },
        { t:"Chaque lobule est vascularisé par deux artères pulmonaires", ok:false, exp:"Par une seule branche artérielle." },
        { t:"Chaque lobule est drainé par deux veines lobulaires", ok:false, exp:"" }
      ]},
      { id:"q36", texte:"Les rôles des voies aériennes supérieures sont :", options:[
        { t:"Le réchauffement de l'air.", ok:true, exp:"" },
        { t:"Les échanges gazeux", ok:false, exp:"Se font au niveau des alvéoles." },
        { t:"L'épuration de l'air", ok:true, exp:"" },
        { t:"L'oxygénation du sang.", ok:false, exp:"" },
        { t:"La déshydratation de l'air", ok:false, exp:"Elles assurent l'humidification de l'air." }
      ]},
      { id:"q37", texte:"La trachée :", options:[
        { t:"Est un conduit cylindrique creux aplati au niveau de sa face antérieure", ok:false, exp:"Aplatie au niveau de sa face postérieure." },
        { t:"Est située entre le pharynx et les bronches principales", ok:false, exp:"Entre le larynx et les bronches principales." },
        { t:"Se trouve en arrière de l'œsophage", ok:false, exp:"En avant de l'œsophage." },
        { t:"A un trajet oblique vers le bas, vers l'arrière et légèrement vers la droite.", ok:true, exp:"" },
        { t:"Présente les mêmes rapports au niveau thoracique et au niveau cervical.", ok:false, exp:"" }
      ]},
      { id:"q38", texte:"Les rapports antérieurs de la trachée au niveau thoracique sont :", options:[
        { t:"Le tronc de l'artère pulmonaire", ok:false, exp:"" },
        { t:"La veine cave supérieure", ok:false, exp:"Rapport droit." },
        { t:"Le tronc veineux brachio-céphalique gauche", ok:true, exp:"" },
        { t:"Le tronc artériel brachio-céphalique", ok:true, exp:"" },
        { t:"L'artère subclavière gauche.", ok:false, exp:"Rapport gauche." }
      ]},
      { id:"q39", texte:"Cette question concerne les bronches principales ; Quelles sont les propositions justes ?", options:[
        { t:"La bronche principale gauche est surmontée par l'artère pulmonaire gauche et la crosse de l'aorte", ok:true, exp:"" },
        { t:"L'artère pulmonaire droite croise la face postérieure de la bronche principale droite", ok:false, exp:"Elle croise sa face antérieure." },
        { t:"La grande veine azygos passe au-dessus de la bronche principale droite", ok:true, exp:"" },
        { t:"Les veines pulmonaires croisent la face postérieure des bronches principales.", ok:false, exp:"Elles passent en avant." },
        { t:"Les artères et les veines bronchiques sont situées en arrière des bronches principales", ok:true, exp:"" }
      ]},
      { id:"q40", texte:"La division bronchique au niveau du poumon gauche se fait de la manière suivante :", options:[
        { t:"La bronche lobaire supérieure gauche se divise en trois branches segmentaires.", ok:false, exp:"" },
        { t:"La bronche lobaire supérieure gauche se divise en bronche culminale et lingulaire.", ok:true, exp:"" },
        { t:"La bronche lingulaire se divise en cinq branches segmentaires.", ok:false, exp:"En deux branches." },
        { t:"La bronche culminale se divise en deux branches segmentaires", ok:false, exp:"En trois branches." },
        { t:"La bronche lobaire inférieure gauche se divise en cinq branches segmentaires", ok:true, exp:"" }
      ]},
      { id:"q41", texte:"Quels sont les éléments qui appartiennent au lobule pulmonaire ?", options:[
        { t:"La bronche centro-lobulaire", ok:false, exp:"On parle de bronchiole (pas de cartilage)." },
        { t:"La bronchiole respiratoire", ok:true, exp:"" },
        { t:"La bronche principale", ok:false, exp:"" },
        { t:"La bronchiole terminale", ok:true, exp:"" },
        { t:"La bronche segmentaire.", ok:false, exp:"" }
      ]},
      { id:"q42", texte:"La vascularisation du lobule :", options:[
        { t:"Chaque lobule reçoit deux branches de l'artère pulmonaire", ok:false, exp:"Une seule branche." },
        { t:"Chaque lobule est drainé par deux veines lobulaires", ok:true, exp:"" },
        { t:"Les veines lobulaires occupent la partie centrale du lobule.", ok:false, exp:"Elles sont périphériques (interlobulaires)." },
        { t:"Les veines lobulaires contiennent du sang non oxygéné.", ok:false, exp:"Elles contiennent du sang oxygéné." },
        { t:"Chaque lobule est vascularisé par deux veines lobulaires", ok:false, exp:"" }
      ]},
      { id:"q43", texte:"On appelle bronchiole toute voie aérienne qui ne possède pas :", options:[
        { t:"Une muqueuse.", ok:false, exp:"" },
        { t:"Une adventice", ok:false, exp:"" },
        { t:"Un cartilage.", ok:true, exp:"" },
        { t:"Des muscles.", ok:false, exp:"" },
        { t:"Une lumière.", ok:false, exp:"" }
      ]},
      { id:"q44", texte:"Concernant la vascularisation des poumons ; quelles sont les propositions justes ?", options:[
        { t:"L'artère pulmonaire ramène du sang non oxygéné vers les poumons", ok:true, exp:"" },
        { t:"Les veines pulmonaires ramènent du sang vers le cœur droit", ok:false, exp:"Vers l'atrium gauche." },
        { t:"Les artères pulmonaires sont des artères nourricières pour les poumons", ok:false, exp:"Vascularisation fonctionnelle." },
        { t:"L'artère pulmonaire se divise dans le poumon et suit la division bronchique jusqu'aux alvéoles.", ok:true, exp:"" },
        { t:"Les artères bronchiques sont des branches collatérales de l'artère pulmonaire.", ok:false, exp:"De l'aorte thoracique." }
      ]},
      { id:"q45", texte:"Cette question concerne l'alvéole :", options:[
        { t:"Est la partie terminale des voies aériennes", ok:true, exp:"" },
        { t:"Sa paroi est formée par des pneumocytes I et II", ok:true, exp:"" },
        { t:"Sa paroi contient du cartilage", ok:false, exp:"" },
        { t:"Sa surface est entourée de capillaires sanguins.", ok:true, exp:"" },
        { t:"À l'intérieur de l'alvéole se trouve le surfactant", ok:true, exp:"" }
      ]},
      { id:"q46", texte:"Quels sont les vaisseaux qui appartiennent à la vascularisation nourricière des poumons ?", options:[
        { t:"L'artère pulmonaire", ok:false, exp:"" },
        { t:"L'artère bronchique", ok:true, exp:"" },
        { t:"Les veines pulmonaires", ok:false, exp:"" },
        { t:"Les veines bronchiques", ok:true, exp:"" },
        { t:"Les veines azygos", ok:false, exp:"" }
      ]},
      { id:"q47", texte:"La trachée :", options:[
        { t:"Est un cylindre creux qui relie le pharynx aux bronches principales", ok:false, exp:"Relie le larynx aux bronches principales." },
        { t:"Commence en regard de C6 (6ème vertèbre cervicale)", ok:true, exp:"" },
        { t:"Est formée par des anneaux complets", ok:false, exp:"Anneaux incomplets en fer à cheval." },
        { t:"Les anneaux sont séparés par les muscles trachéaux", ok:false, exp:"Ils sont reliés entre eux par les ligaments annulaires." },
        { t:"Se termine en regard de Th4 (4ème vertèbre thoracique).", ok:true, exp:"" }
      ]},
      { id:"q48", texte:"La trachée :", options:[
        { t:"Dans le plan sagittal, elle présente un trajet vertical vers le bas et vers l'arrière", ok:true, exp:"" },
        { t:"Occupe la partie centrale au niveau du cou", ok:true, exp:"" },
        { t:"Présente dans le plan frontal un trajet vertical vers le bas et légèrement vers la droite", ok:true, exp:"" },
        { t:"Est palpable le long de son trajet", ok:false, exp:"Seulement dans sa portion cervicale." },
        { t:"L'angle sternal représente la limite entre la trachée cervicale et la trachée thoracique.", ok:false, exp:"La limite est le bord supérieur du manubrium sternal." }
      ]},
      { id:"q49", texte:"Les rapports antérieurs de la trachée au niveau thoracique sont :", options:[
        { t:"Le tronc veineux brachio-céphalique droit", ok:false, exp:"" },
        { t:"Les veines thyroïdiennes inférieures", ok:false, exp:"Rapport cervical." },
        { t:"Le tronc veineux brachio-céphalique gauche", ok:true, exp:"" },
        { t:"Le nerf récurrent gauche", ok:false, exp:"Rapport gauche." },
        { t:"L'artère pulmonaire droite", ok:false, exp:"" }
      ]},
      { id:"q50", texte:"La bronche principale gauche :", options:[
        { t:"Est surmontée par la crosse de l'aorte", ok:true, exp:"" },
        { t:"Sous la bronche gauche passe le tronc artériel brachio-céphalique", ok:false, exp:"" },
        { t:"Est surmontée par l'artère pulmonaire gauche", ok:true, exp:"" },
        { t:"Croisée en arrière par les artères bronchiques gauches", ok:true, exp:"" },
        { t:"En avant d'elle passe le tronc veineux brachio-céphalique.", ok:false, exp:"" }
      ]}
    ]}
    ]}
  ]}
};

// ----- style -----
(function(){
  const st=document.createElement("style");
  st.textContent=`
.qm-head{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.qm-head h2{font-size:20px}
.qm-back{width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--text);font-size:18px;cursor:pointer;flex-shrink:0}
.qm-card{background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;margin-bottom:14px}
.qm-ill{height:110px;position:relative;background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--c) 28%,var(--card)),var(--card))}
.qm-ill svg{width:100%;height:100%;fill:none;stroke:var(--c);stroke-width:2;stroke-linecap:round}
.qm-badge{position:absolute;top:10px;right:10px;font-size:10px;font-weight:700;padding:4px 10px;border-radius:12px;background:var(--bg);color:var(--text)}
.qm-body{padding:16px}
.qm-body h3{font-size:18px}
.qm-meta{color:var(--muted);font-size:13px;margin:8px 0 12px}
.qm-bar{height:5px;border-radius:5px;background:var(--line);overflow:hidden}
.qm-bar i{display:block;height:100%;background:var(--c)}
.qm-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;font-size:12px;font-weight:600;color:var(--c)}
.qm-btn{padding:8px 14px;border-radius:20px;border:1px solid var(--line);background:transparent;color:var(--text);font-size:12px;font-weight:600;cursor:pointer}
.qm-btn.main{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.qm-q{font-size:18px;line-height:1.35;margin-bottom:6px}
.qm-lab{font-size:11px;font-weight:700;letter-spacing:.5px;color:#22c55e;margin:12px 0 0}
.qm-opt{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1px solid var(--line);border-radius:16px;margin-top:10px;cursor:pointer;background:var(--bg)}
.qm-opt.on{border-color:var(--accent)}
.qm-opt.ok{background:rgba(34,197,94,.18);border-color:#22c55e}
.qm-opt.ko{background:rgba(239,68,68,.18);border-color:#ef4444}
.qm-opt em{display:block;font-size:12px;color:var(--muted);margin-top:6px;font-style:italic;font-weight:400}
.qm-dot{width:22px;height:22px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;color:#fff}
.qm-opt.on .qm-dot{border-color:var(--accent);background:var(--accent)}
.qm-opt.ok .qm-dot{background:#22c55e;border-color:#22c55e}
.qm-opt.ko .qm-dot{background:#ef4444;border-color:#ef4444}`;
  document.head.appendChild(st);
})();

// ----- outils -----
let QS=null;
const $m=()=>document.getElementById("page-module");
const refQ=(mod,c,q)=>mod.id+"-"+c.id+"-"+q.id;
function entete(titre,sous,retour){
  return `<div class="qm-head"><button class="qm-back" onclick="${retour}">←</button><div><h2>${esc(titre)}</h2><p class="small-note" style="margin:0">${sous}</p></div></div>`;
}
async function fait(mod){
  const s=new Set();
  try{
    const {data}=await sb.from("points_log").select("ref").eq("type","qcm").like("ref",mod.id+"-%");
    (data||[]).forEach(r=>s.add(r.ref));
  }catch(e){}
  return s;
}

// ----- page du module (liste des cours) -----
function openModule(nom){
  document.getElementById("page-dash").classList.add("hidden");
  $m().classList.remove("hidden");
  rendreModule(nom);
}
async function rendreModule(nom){
  const mod=MODULES_QCM[nom];
  if(!mod){
    $m().innerHTML=entete(nom,"","goDash()")+'<div class="card"><p class="small-note">Les questions de ce module arrivent bientôt.</p></div>';
    return;
  }
  const done=await fait(mod);
  let h=entete(nom,mod.cours.length+" cours","goDash()");
  mod.cours.forEach(c=>{
    const n=c.questions.length, d=c.questions.filter(q=>done.has(refQ(mod,c,q))).length, p=n?Math.round(d*100/n):0;
    const badge=(d>0&&d<n)?'<span class="qm-badge">EN COURS</span>':(d===n&&n>0?'<span class="qm-badge">TERMINÉ</span>':"");
    h+=`<div class="qm-card" style="--c:${mod.couleur}">
      <div class="qm-ill">${badge}<svg viewBox="0 0 200 100"><path d="M20 80Q100 0 180 80" opacity=".9"/><path d="M35 80Q100 18 165 80" opacity=".7"/><path d="M50 80Q100 36 150 80" opacity=".5"/><path d="M65 80Q100 54 135 80" opacity=".3"/></svg></div>
      <div class="qm-body"><h3>${esc(c.titre)}</h3>
        <p class="qm-meta">📖 ${d} / ${n} questions</p>
        <div class="qm-bar"><i style="width:${p}%"></i></div>
        <div class="qm-foot"><span>${p} % complété</span><span>
          ${d>0?`<button class="qm-btn" onclick="demarrer('${esc(nom)}','${c.id}',true)">↻ Recommencer</button> `:""}
          <button class="qm-btn main" onclick="demarrer('${esc(nom)}','${c.id}',false)">${d>0&&d<n?"Continuer":"Commencer"}</button>
        </span></div></div></div>`;
  });
  $m().innerHTML=h;
}

// ----- les QCM -----
async function demarrer(nom,cid,recommencer){
  const mod=MODULES_QCM[nom], c=mod.cours.find(x=>x.id===cid);
  let idx=0;
  if(!recommencer){
    const done=await fait(mod);
    const i=c.questions.findIndex(q=>!done.has(refQ(mod,c,q)));
    idx=i<0?0:i;
  }
  QS={nom,mod,c,idx,sel:new Set(),valide:false,score:0};
  rendreQuestion();
}
function rendreQuestion(){
  const {nom,c,idx,sel,valide}=QS, q=c.questions[idx];
  const multi=q.options.filter(o=>o.ok).length>1;
  let h=entete(c.titre,`Question ${idx+1} / ${c.questions.length}`,`rendreModule('${esc(nom)}')`);
  h+=`<div class="card" style="margin-top:0"><h3 class="qm-q">${esc(q.texte)}</h3>`;
  if(multi&&!valide) h+='<p class="small-note">Plusieurs réponses possibles.</p>';
  if(valide) h+='<p class="qm-lab">● CORRECTION</p>';
  q.options.forEach((o,i)=>{
    const ch=sel.has(i); let cl="qm-opt", pic="";
    if(valide){ if(o.ok){cl+=" ok";pic="✓";} else if(ch){cl+=" ko";pic="✕";} }
    else if(ch) cl+=" on";
    h+=`<div class="${cl}" onclick="choisir(${i})"><span class="qm-dot">${pic}</span><div><b>${esc(o.t)}</b>${valide&&o.exp?`<em>${esc(o.exp)}</em>`:""}</div></div>`;
  });
  h+=valide
    ? `<button class="btn" onclick="suivant()">${idx<c.questions.length-1?"Question suivante →":"Terminer"}</button>`
    : '<button class="btn" onclick="valider()">Valider</button>';
  $m().innerHTML=h+"</div>";
}
function choisir(i){
  if(QS.valide) return;
  const q=QS.c.questions[QS.idx];
  if(q.options.filter(o=>o.ok).length>1){ QS.sel.has(i)?QS.sel.delete(i):QS.sel.add(i); }
  else QS.sel=new Set([i]);
  rendreQuestion();
}
function valider(){
  if(QS.sel.size===0){ alert("Choisis au moins une réponse."); return; }
  const q=QS.c.questions[QS.idx];
  const bonnes=q.options.map((o,i)=>o.ok?i:-1).filter(i=>i>=0);
  if(bonnes.length===QS.sel.size && bonnes.every(i=>QS.sel.has(i))) QS.score++;
  QS.valide=true;
  if(typeof gagnerPoints==="function" && user) gagnerPoints("qcm",refQ(QS.mod,QS.c,q)); // +1 point (une seule fois par question)
  rendreQuestion();
}
function suivant(){
  if(QS.idx<QS.c.questions.length-1){ QS.idx++; QS.sel=new Set(); QS.valide=false; rendreQuestion(); return; }
  const n=QS.c.questions.length;
  $m().innerHTML=entete(QS.c.titre,"Terminé","rendreModule('"+esc(QS.nom)+"')")+
    `<div class="card" style="margin-top:0;text-align:center"><div class="score-big"><span>${QS.score} / ${n}</span><small>bonnes réponses</small></div>
    <button class="btn" onclick="demarrer('${esc(QS.nom)}','${QS.c.id}',true)">↻ Recommencer</button>
    <button class="btn" style="background:var(--btn2);color:var(--text)" onclick="rendreModule('${esc(QS.nom)}')">Retour aux cours</button></div>`;
}
