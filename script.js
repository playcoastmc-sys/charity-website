const translations = {
    en: {
        brand_name: "Dar Al Mousinine",
        assoc_subtitle: "Association Musulmane de Bienfaisance",
        nav_home: "Home",
        nav_about: "About Us",
        nav_contact: "Contact Us",
        nav_gallery: "Gallery",
        nav_donate: "Donate",
        footer_brand: "Dar Al Mousinine - Meknès",
        footer_mission: "Dedicated to providing dignified housing, healthcare, and daily support for elderly residents in Meknès.",
        footer_quick: "Quick Links",
        footer_involved: "Get Involved",
        footer_volunteer: "Volunteer With Us",
        footer_sponsor: "Sponsor a Resident",
        footer_visit: "Organize a Visit",
        footer_contact_title: "Contact & Location",
        footer_address: "Route d'Agourai, Meknès (VCFH+3Q6)",
        footer_hours: "Visiting Hours (30 min limit): Daily except Saturday and Sunday, 9:00 AM – 3:00 PM",
        footer_copyright: "© 2026 Dar Al Mousinine - Association Musulmane de Bienfaisance, Meknès. All rights reserved.",

        hero_badge: "Meknès, Morocco",
        hero_title: "Dignity, Care, and Community for Our Elders",
        hero_desc: "At Dar Al Mousinine (Association Musulmane de Bienfaisance), we provide warm shelter, daily meals, healthcare, and companionship to seniors in need across Meknès.",
        hero_donate: "Donate Now",
        hero_learn: "Learn More",
        don_title: "Support Our Elders",
        don_sub: "Every contribution directly funds meals, medication, and daily care at Dar Al Mousinine. No account required.",
        freq_once: "One-Time",
        freq_monthly: "Monthly",
        amt_50: "50 MAD",
        amt_100: "100 MAD",
        amt_250: "250 MAD",
        amt_500: "500 MAD",
        custom_placeholder: "Or enter custom amount (MAD)",
        impact_50: "Provides warm, nutritious meals for an elder for 3 days.",
        impact_100: "Covers essential daily hygiene and comfort supplies.",
        impact_250: "Helps fund weekly medication and health checkups.",
        impact_500: "Supports full housing, meals, and care for a week.",
        impact_custom: "Every dirham directly supports elderly residents in Meknès.",
        rib_title: "Direct Bank Transfer (Virement Bancaire)",
        rib_beneficiary_label: "Beneficiary:",
        rib_beneficiary_val: "Association Musulmane de Bienfaisance - Dar Al Mousinine (Meknès)",
        rib_bank_label: "Bank:",
        rib_num_label: "RIB:",
        proceed_btn: function(amt, freq) {
            return "Proceed to Donate (" + amt + " MAD - " + freq + ")";
        },
        copied_msg: "RIB copied to your clipboard! ",
        transfer_once: function(amt) {
            return "Open your banking app and send a transfer of <strong>" + amt + " MAD</strong> to the RIB above.";
        },
        transfer_monthly: function(amt) {
            return "Open your banking app and set up a recurring monthly transfer of <strong>" + amt + " MAD</strong> to the RIB above.";
        },
        invalid_amt: "Please select or enter a valid donation amount.",

        about_title: "About Dar Al Mousinine",
        about_subtitle: "Caring for elderly residents in Meknès with dignity, warmth, and community support.",
        story_heading: "Our Story & Mission",
        story_p1: "Inaugurated in 1979 along Route d'Agourai in Meknès, Dar Al Mousinine is a social protection center run by the Association Musulmane de Bienfaisance. For over four decades, we have provided a safe, dignified home for elderly residents in need of care and support.",
        story_p2: "With dedicated pavilions for men and women, an on-site infirmary, a mosque, and daily meal services, our team works alongside local volunteers and medical caravans to ensure every resident lives with comfort, health, and companionship.",
        services_heading: "What We Provide",
        srv1_title: "Safe Housing & Meals",
        srv1_desc: "Clean, comfortable living spaces and nutritious daily meals prepared with care.",
        srv2_title: "Medical & Daily Care",
        srv2_desc: "Regular health checkups, medication support, and attentive 24/7 personal assistance.",
        srv3_title: "Community & Companionship",
        srv3_desc: "Social activities, spiritual support, and regular visits from caring community members.",
        about_cta_text: "Want to support our residents? Your contribution or visit makes a real difference.",
        about_cta_visit: "Plan a Visit",

        contact_title: "Contact & Visit Us",
        contact_subtitle: "Reach out by phone or email, or visit our elders during visiting hours in Meknès.",
        contact_loc_label: "Location",
        contact_loc_val: "Route d'Agourai, Meknès, Morocco",
        contact_phone_label: "Phone",
        contact_email_label: "Email",
        contact_hours_label: "Visiting Hours",
        contact_hours_val: "Visiting Hours (30 min limit): Daily except Saturday and Sunday, 9:00 AM – 3:00 PM"
    },
    fr: {
        brand_name: "Dar Al Mousinine",
        assoc_subtitle: "Association Musulmane de Bienfaisance",
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_contact: "Contact",
        nav_gallery: "Galerie",
        nav_donate: "Faire un don",
        footer_brand: "Dar Al Mousinine - Meknès",
        footer_mission: "Dédiée à offrir un logement digne, des soins de santé et un soutien quotidien aux personnes âgées à Meknès.",
        footer_quick: "Liens rapides",
        footer_involved: "S'impliquer",
        footer_volunteer: "Devenir bénévole",
        footer_sponsor: "Parrainer un résident",
        footer_visit: "Organiser une visite",
        footer_contact_title: "Contact & Adresse",
        footer_address: "Route d'Agourai, Meknès (VCFH+3Q6)",
        footer_hours: "Heures de visite (limite de 30 min) : Tous les jours sauf samedi et dimanche, 9h00 – 15h00",
        footer_copyright: "© 2026 Dar Al Mousinine - Association Musulmane de Bienfaisance, Meknès. Tous droits réservés.",

        hero_badge: "Meknès, Maroc",
        hero_title: "Dignité, soins et solidarité pour nos aînés",
        hero_desc: "À Dar Al Mousinine (Association Musulmane de Bienfaisance), nous offrons un hébergement chaleureux, des repas quotidiens, des soins médicaux et une présence bienveillante aux personnes âgées à Meknès.",
        hero_donate: "Faire un don",
        hero_learn: "En savoir plus",
        don_title: "Soutenez nos aînés",
        don_sub: "Chaque contribution finance directement les repas, les médicaments et les soins quotidiens à Dar Al Mousinine. Aucun compte requis.",
        freq_once: "Ponctuel",
        freq_monthly: "Mensuel",
        amt_50: "50 MAD",
        amt_100: "100 MAD",
        amt_250: "250 MAD",
        amt_500: "500 MAD",
        custom_placeholder: "Ou entrez un montant libre (MAD)",
        impact_50: "Offre des repas chauds et nutritifs à un aîné pendant 3 jours.",
        impact_100: "Couvre les produits essentiels d'hygiène et de confort quotidien.",
        impact_250: "Aide à financer les médicaments hebdomadaires et les bilans de santé.",
        impact_500: "Soutient l'hébergement complet, les repas et les soins pendant une semaine.",
        impact_custom: "Chaque dirham soutient directement les résidents âgés à Meknès.",
        rib_title: "Virement Bancaire Direct",
        rib_beneficiary_label: "Bénéficiaire :",
        rib_beneficiary_val: "Association Musulmane de Bienfaisance - Dar Al Mousinine (Meknès)",
        rib_bank_label: "Banque :",
        rib_num_label: "RIB :",
        proceed_btn: function(amt, freq) {
            return "Continuer le don (" + amt + " MAD - " + freq + ")";
        },
        copied_msg: "RIB copié dans le presse-papiers ! ",
        transfer_once: function(amt) {
            return "Ouvrez votre application bancaire et effectuez un virement de <strong>" + amt + " MAD</strong> vers le RIB ci-dessus.";
        },
        transfer_monthly: function(amt) {
            return "Ouvrez votre application bancaire et programmez un virement permanent mensuel de <strong>" + amt + " MAD</strong> vers le RIB ci-dessus.";
        },
        invalid_amt: "Veuillez sélectionner ou saisir un montant valide.",

        about_title: "À propos de Dar Al Mousinine",
        about_subtitle: "Accompagner les personnes âgées à Meknès avec dignité, chaleur humaine et solidarité.",
        story_heading: "Notre histoire et notre mission",
        story_p1: "Inauguré en 1979 sur la route d'Agourai à Meknès, Dar Al Mousinine est un centre de protection sociale géré par l'Association Musulmane de Bienfaisance. Depuis plus de quatre décennies, nous offrons un foyer sûr et digne aux personnes âgées ayant besoin de soins et de soutien.",
        story_p2: "Doté de pavillons dédiés aux hommes et aux femmes, d'une infirmerie sur place, d'une mosquée et d'un service de restauration quotidienne, notre équipe collabore avec des bénévoles locaux et des caravanes médicales pour garantir confort, santé et compagnie à chaque résident.",
        services_heading: "Ce que nous offrons",
        srv1_title: "Hébergement sûr et repas",
        srv1_desc: "Des espaces de vie propres et confortables ainsi que des repas quotidiens nutritifs préparés avec soin.",
        srv2_title: "Soins médicaux et quotidiens",
        srv2_desc: "Des bilans de santé réguliers, un suivi des traitements et une assistance personnelle attentive 24h/24 et 7j/7.",
        srv3_title: "Communauté et convivialité",
        srv3_desc: "Des activités sociales, un accompagnement spirituel et des visites régulières de membres bienveillants de la communauté.",
        about_cta_text: "Vous souhaitez soutenir nos résidents ? Votre contribution ou votre visite fait une réelle différence.",
        about_cta_visit: "Planifier une visite",

        contact_title: "Contactez-nous & Rendez-nous visite",
        contact_subtitle: "Contactez-nous par téléphone ou par e-mail, ou rendez visite à nos aînés pendant les heures d'ouverture à Meknès.",
        contact_loc_label: "Adresse",
        contact_loc_val: "Route d'Agourai, Meknès, Maroc",
        contact_phone_label: "Téléphone",
        contact_email_label: "E-mail",
        contact_hours_label: "Heures de visite",
        contact_hours_val: "Heures de visite (limite de 30 min) : Tous les jours sauf samedi et dimanche, 9h00 – 15h00"
    },
    ar: {
        brand_name: "دار المسنين",
        assoc_subtitle: "الجمعية الإسلامية الخيرية",
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_contact: "اتصل بنا",
        nav_gallery: "معرض الصور",
        nav_donate: "تبرع",
        footer_brand: "دار المسنين - مكناس",
        footer_mission: "مكرسة لتوفير السكن اللائق والرعاية الصحية والدعم اليومي لكبار السن في مكناس.",
        footer_quick: "روابط سريعة",
        footer_involved: "ساهم معنا",
        footer_volunteer: "تطوع معنا",
        footer_sponsor: "اكفل مقيماً",
        footer_visit: "نظم زيارة",
        footer_contact_title: "التواصل والموقع",
        footer_address: "طريق أكوراي، مكناس (VCFH+3Q6)",
        footer_hours: "أوقات الزيارة (بحد أقصى 30 دقيقة): يومياً ما عدا السبت والأحد، من 9:00 صباحاً إلى 3:00 مساءً",
        footer_copyright: "© 2026 دار المسنين - الجمعية الإسلامية الخيرية، مكناس. جميع الحقوق محفوظة.",
        hero_badge: "مكناس، المغرب",
        hero_title: "الكرامة والرعاية والتضامن لكبار السن",
        hero_desc: "في دار المسنين (الجمعية الإسلامية الخيرية)، نوفر المأوى الدافئ، والوجبات اليومية، والرعاية الصحية، والرفقة للمسنين المحتاجين في مدينة مكناس.",
        hero_donate: "تبرع الآن",
        hero_learn: "اعرف المزيد",
        don_title: "ادعم كبار السن",
        don_sub: "كل مساهمة تمول مباشرة الوجبات والأدوية والرعاية اليومية في دار المسنين. لا حاجة لإنشاء حساب.",
        freq_once: "مرة واحدة",
        freq_monthly: "شهري",
        amt_50: "50 درهم",
        amt_100: "100 درهم",
        amt_250: "250 درهم",
        amt_500: "500 درهم",
        custom_placeholder: "أو أدخل مبلغاً آخر (بالدرهم)",
        impact_50: "يوفر وجبات دافئة ومغذية لمسن لمدة 3 أيام.",
        impact_100: "يغطي مستلزمات النظافة والراحة اليومية الأساسية.",
        impact_250: "يساهم في تمويل الأدوية الأسبوعية والفحوصات الطبية.",
        impact_500: "يدعم الإيواء الكامل والوجبات والرعاية لمدة أسبوع.",
        impact_custom: "كل درهم يدعم بشكل مباشر نزلاء الدار في مكناس.",
        rib_title: "تحويل بنكي مباشر (Virement Bancaire)",
        rib_beneficiary_label: "المستفيد:",
        rib_beneficiary_val: "الجمعية الإسلامية الخيرية - دار المسنين (مكناس)",
        rib_bank_label: "البنك:",
        rib_num_label: "رقم الحساب (RIB):",
        proceed_btn: function(amt, freq) {
            return "متابعة التبرع (" + amt + " درهم - " + freq + ")";
        },
        copied_msg: "تم نسخ رقم الحساب البنكي (RIB)! ",
        transfer_once: function(amt) {
            return "افتح تطبيقك البنكي وأرسل تحويلاً بقيمة <strong>" + amt + " درهم</strong> إلى رقم الحساب أعلاه.";
        },
        transfer_monthly: function(amt) {
            return "افتح تطبيقك البنكي وقم بإعداد تحويل شهري دائم بقيمة <strong>" + amt + " درهم</strong> إلى رقم الحساب أعلاه.";
        },
        invalid_amt: "يرجى اختيار أو إدخال مبلغ صحيح للتبرع.",
        about_title: "حول دار المسنين",
        about_subtitle: "رعاية كبار السن في مكناس بكرامة ودفء ودعم مجتمعي.",
        story_heading: "قصتنا ورسالتنا",
        story_p1: "تأسست دار المسنين عام 1979 على طريق أكوراي بمدينة مكناس، وهي مركز للرعاية الاجتماعية تديره الجمعية الإسلامية الخيرية. منذ أكثر من أربعة عقود، نوفر مأوى آمناً ولائقاً لكبار السن المحتاجين إلى الرعاية والدعم.",
        story_p2: "بفضل أجنحة مخصصة للرجال والنساء، ومصحة داخلية، ومسجد، وخدمة وجبات يومية، يعمل فريقنا جنباً إلى جنب مع المتطوعين المحليين والقوافل الطبية لضمان حياة كريمة وصحية ومليئة بالرفقة لكل مقيم.",
        services_heading: "ما نقدمه",
        srv1_title: "سكن آمن ووجبات يومية",
        srv1_desc: "مساحات معيشة نظيفة ومريحة ووجبات يومية مغذية تُحضَّر بعناية.",
        srv2_title: "رعاية طبية ويومية",
        srv2_desc: "فحوصات صحية منتظمة، ومتابعة للأدوية، ومساعدة شخصية يقظة على مدار الساعة.",
        srv3_title: "التضامن والرفقة",
        srv3_desc: "أنشطة اجتماعية، ودعم روحي، وزيارات منتظمة من أفراد المجتمع المتضامنين.",
        about_cta_text: "هل ترغب في دعم نزلائنا؟ مساهمتك أو زيارتك تصنع فرقاً حقيقياً.",
        about_cta_visit: "نظم زيارة",
        contact_title: "تواصل معنا وقم بزيارتنا",
        contact_subtitle: "تواصل معنا عبر الهاتف أو البريد الإلكتروني، أو قم بزيارة كبار السن خلال أوقات الزيارة في مكناس.",
        contact_loc_label: "الموقع",
        contact_loc_val: "طريق أكوراي، مكناس، المغرب",
        contact_phone_label: "الهاتف",
        contact_email_label: "البريد الإلكتروني",
        contact_hours_label: "أوقات الزيارة",
        contact_hours_val: "أوقات الزيارة (بحد أقصى 30 دقيقة): يومياً ما عدا السبت والأحد، من 9:00 صباحاً إلى 3:00 مساءً"
    }
};

document.addEventListener("DOMContentLoaded", function() {
    let currentLang = localStorage.getItem("site_lang") || "en";
    let selectedAmount = 100;
    let selectedFreqKey = "one-time";
    let currentImpactKey = "impact_100";

    const langBtns = document.querySelectorAll(".lang-btn");
    const amountBtns = document.querySelectorAll(".amount-btn");
    const customInput = document.getElementById("custom-amount");
    const impactText = document.getElementById("impact-text");
    const proceedBtn = document.getElementById("proceed-donate");
    const freqBtns = document.querySelectorAll(".freq-btn");
    const ribBox = document.getElementById("rib-box");
    const ribNumber = document.getElementById("rib-number");
    const transferInstruction = document.getElementById("transfer-instruction");

    function updateButton() {
        if (!proceedBtn) return;
        const t = translations[currentLang];
        const freqLabel = selectedFreqKey === "monthly" ? t.freq_monthly : t.freq_once;
        proceedBtn.textContent = t.proceed_btn(selectedAmount, freqLabel);
    }

    function applyLanguage(lang) {
        currentLang = translations[lang] ? lang : "en";
        localStorage.setItem("site_lang", currentLang);
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

        langBtns.forEach(function(btn) {
            btn.classList.toggle("active", btn.dataset.lang === currentLang);
        });

        const t = translations[currentLang];
        document.querySelectorAll("[data-i18n]").forEach(function(el) {
            const key = el.getAttribute("data-i18n");
            if (typeof t[key] === "string") {
                el.textContent = t[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el) {
            const key = el.getAttribute("data-i18n-placeholder");
            if (typeof t[key] === "string") {
                el.placeholder = t[key];
            }
        });

        if (impactText && t[currentImpactKey]) {
            impactText.textContent = t[currentImpactKey];
        }

        updateButton();
    }

    langBtns.forEach(function(btn) {
        btn.addEventListener("click", function() {
            applyLanguage(btn.dataset.lang);
        });
    });

    if (proceedBtn && customInput && impactText) {
        freqBtns.forEach(function(btn) {
            btn.addEventListener("click", function() {
                freqBtns.forEach(function(b) {
                    b.classList.remove("active");
                });
                btn.classList.add("active");
                selectedFreqKey = btn.dataset.freq || "one-time";
                updateButton();
            });
        });

        amountBtns.forEach(function(btn) {
            btn.addEventListener("click", function() {
                amountBtns.forEach(function(b) {
                    b.classList.remove("active");
                });
                btn.classList.add("active");
                customInput.value = "";
                selectedAmount = Number(btn.dataset.amount);
                currentImpactKey = btn.dataset.impactKey || "impact_100";
                impactText.textContent = translations[currentLang][currentImpactKey];
                updateButton();
            });
        });

        customInput.addEventListener("input", function() {
            amountBtns.forEach(function(b) {
                b.classList.remove("active");
            });
            selectedAmount = Number(customInput.value) || 0;
            currentImpactKey = "impact_custom";
            impactText.textContent = translations[currentLang].impact_custom;
            updateButton();
        });

        proceedBtn.addEventListener("click", async function() {
            const t = translations[currentLang];
            if (!selectedAmount || selectedAmount <= 0) {
                alert(t.invalid_amt);
                return;
            }

            const cleanRib = ribNumber ? ribNumber.textContent.replace(/\s+/g, "") : "";
            let copiedText = "";
            if (cleanRib && navigator.clipboard) {
                try {
                    await navigator.clipboard.writeText(cleanRib);
                    copiedText = t.copied_msg;
                } catch (err) {
                    copiedText = "";
                }
            }

            if (transferInstruction && ribBox) {
                const msg = selectedFreqKey === "monthly"
                    ? t.transfer_monthly(selectedAmount)
                    : t.transfer_once(selectedAmount);
                transferInstruction.innerHTML = copiedText + msg;
                ribBox.classList.add("highlight");
                ribBox.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        });
    }

    const gallery = document.getElementById("gallery");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    if (gallery && prevBtn && nextBtn) {
        const scrollAmount = 296;
        nextBtn.addEventListener("click", function() {
            gallery.scrollBy({ left: currentLang === "ar" ? -scrollAmount : scrollAmount, behavior: "smooth" });
        });
        prevBtn.addEventListener("click", function() {
            gallery.scrollBy({ left: currentLang === "ar" ? scrollAmount : -scrollAmount, behavior: "smooth" });
        });
    }

    applyLanguage(currentLang);
});
