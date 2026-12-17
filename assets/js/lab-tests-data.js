// Lab tests shown on /lab-tests/ and used by the site search.
// Only tests done on a blood or urine sample collected at home (no scans, swabs or centre visits).
// Single source of truth. Every name is copied verbatim from its official Tata 1mg test page
// (https://www.1mg.com/labs/test/...), verified 28 Sep 2026. Add new tests here only.
// Per test: name, about (one plain-language line), tests (parameters) and reports (indicative
// earliest report time from the official 1mg page; varies by city), and price: the official 1mg
// price (mrp and discount too when 1mg shows a discount), copied 17 Dec 2026 by tools/update_prices.py.
// /lab-tests/ is built from this file: run python tools/build_lab_tests_page.py after editing.
window.LAB_TEST_CATEGORIES = [
    {
        "id": "blood",
        "name": "Blood Count & Anaemia",
        "icon": "blood",
        "keywords": [
            "blood",
            "cbc",
            "haemoglobin",
            "hemoglobin",
            "anaemia",
            "anemia",
            "platelet",
            "iron"
        ],
        "tests": [
            {
                "name": "CBC (Complete Blood Count)",
                "about": "Checks red cells, white cells and platelets to screen overall health, infection and anaemia.",
                "tests": 21,
                "reports": "12 hrs",
                "price": "₹349",
                "mrp": "₹389",
                "discount": "10% OFF"
            },
            {
                "name": "Complete Hemogram (CBC & ESR)",
                "about": "A full blood count plus ESR to check blood cells and signs of inflammation in the body.",
                "tests": 22,
                "reports": "12 hrs",
                "price": "₹439",
                "mrp": "₹489",
                "discount": "10% OFF"
            },
            {
                "name": "ESR (Erythrocyte Sedimentation Rate)",
                "about": "Shows whether there is inflammation in the body by how fast red blood cells settle.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹139",
                "mrp": "₹159",
                "discount": "13% OFF"
            },
            {
                "name": "Hb (Hemoglobin)",
                "about": "Measures haemoglobin, the oxygen-carrying protein in blood, to check for anaemia.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹109",
                "mrp": "₹219",
                "discount": "50% OFF"
            },
            {
                "name": "Platelet Count",
                "about": "Counts platelets, the cells that help blood clot — often checked in fever and dengue.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹49",
                "mrp": "₹90",
                "discount": "46% OFF"
            },
            {
                "name": "Peripheral Smear Examination",
                "about": "A microscope check of blood cells for unusual size or shape, used to find the type of anaemia.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹149",
                "mrp": "₹236",
                "discount": "37% OFF"
            },
            {
                "name": "Reticulocyte Count",
                "about": "Counts young red blood cells to see how well the bone marrow is making new blood.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹359",
                "mrp": "₹380",
                "discount": "6% OFF"
            },
            {
                "name": "Total Leukocyte Count",
                "about": "Counts white blood cells to help detect infection, inflammation or bone marrow problems.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹99",
                "mrp": "₹170",
                "discount": "42% OFF"
            },
            {
                "name": "Differential Leukocyte Count",
                "about": "Shows the share of each type of white blood cell — useful in infections and allergies.",
                "tests": 5,
                "reports": "12 hrs",
                "price": "₹139",
                "mrp": "₹150",
                "discount": "7% OFF"
            },
            {
                "name": "Absolute Eosinophil Count",
                "about": "Measures eosinophils, white cells that rise in allergies, asthma and some infections.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹149",
                "mrp": "₹170",
                "discount": "12% OFF"
            },
            {
                "name": "Blood Group ABO & Rh Factor",
                "about": "Finds your blood group (A, B, AB or O) and Rh type — needed for pregnancy, surgery and transfusion.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹139",
                "mrp": "₹169",
                "discount": "18% OFF"
            },
            {
                "name": "Serum Ferritin",
                "about": "Measures your body's stored iron — the best single check for iron deficiency.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹329"
            },
            {
                "name": "Iron, Serum",
                "about": "Measures the iron in your blood to check for iron deficiency or iron overload.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹459"
            },
            {
                "name": "Total Iron Binding Capacity",
                "about": "Checks how well your blood can carry iron — used with iron tests to assess anaemia.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹399"
            },
            {
                "name": "Serum Iron Studies Basic",
                "about": "A set of iron tests to find iron deficiency or iron overload.",
                "tests": 4,
                "reports": "12 hrs",
                "price": "₹549",
                "mrp": "₹609",
                "discount": "10% OFF"
            },
            {
                "name": "Transferrin",
                "about": "Measures transferrin, the protein that carries iron in the blood.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,079"
            },
            {
                "name": "Thalassemia Screening Profile",
                "about": "Screens for thalassemia, an inherited blood disorder — often advised before or during pregnancy.",
                "tests": 7,
                "reports": "24 hrs",
                "price": "₹1,499",
                "mrp": "₹1,665",
                "discount": "10% OFF"
            },
            {
                "name": "Hemoglobin HPLC / Electrophoresis",
                "about": "Identifies abnormal types of haemoglobin to diagnose thalassemia and related disorders.",
                "price": "₹1,039",
                "mrp": "₹1,195",
                "discount": "13% OFF"
            },
            {
                "name": "G6PD - Quantitative Reflex Qualitative",
                "about": "Checks for G6PD enzyme deficiency, an inherited condition where some medicines or foods can break down red cells.",
                "tests": 3,
                "reports": "48 hrs",
                "price": "₹809",
                "mrp": "₹1,250",
                "discount": "35% OFF"
            },
            {
                "name": "Sickling Test",
                "about": "Screens for sickle cell disease or sickle cell trait.",
                "tests": 1,
                "reports": "30 hrs",
                "price": "₹169",
                "mrp": "₹299",
                "discount": "43% OFF"
            }
        ]
    },
    {
        "id": "diabetes",
        "name": "Diabetes",
        "icon": "diabetes",
        "keywords": [
            "diabetes",
            "sugar",
            "glucose",
            "insulin"
        ],
        "tests": [
            {
                "name": "FBS (Fasting Blood Sugar)",
                "about": "Measures blood sugar after an overnight fast to screen for and monitor diabetes.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹89",
                "mrp": "₹129",
                "discount": "31% OFF"
            },
            {
                "name": "PPBS (Postprandial Blood Sugar)",
                "about": "Measures blood sugar about 2 hours after a meal to check how your body handles food.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹99",
                "mrp": "₹179",
                "discount": "45% OFF"
            },
            {
                "name": "RBS (Random Blood Sugar)",
                "about": "A quick blood sugar check at any time of day, without fasting.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹89",
                "mrp": "₹169",
                "discount": "47% OFF"
            },
            {
                "name": "HbA1c (Glycosylated Hemoglobin)",
                "about": "Shows your average blood sugar over the last 2–3 months — key for diagnosing and tracking diabetes.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹419",
                "mrp": "₹479",
                "discount": "13% OFF"
            },
            {
                "name": "Diabetes Screening (HbA1C & Fasting Sugar)",
                "about": "Fasting sugar plus HbA1c together to check for diabetes or prediabetes.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹449",
                "mrp": "₹635",
                "discount": "29% OFF"
            },
            {
                "name": "Glucose 2 hrs Post 75g Load",
                "about": "Sugar is checked 2 hours after a glucose drink to diagnose diabetes or prediabetes.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹79",
                "mrp": "₹160",
                "discount": "51% OFF"
            },
            {
                "name": "Insulin, Fasting",
                "about": "Measures insulin after fasting to check for insulin resistance or low sugar episodes.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹789",
                "mrp": "₹879",
                "discount": "10% OFF"
            },
            {
                "name": "Insulin - Post Prandial",
                "about": "Measures insulin about 2 hours after a meal to see how your body responds to food.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹719",
                "mrp": "₹853",
                "discount": "16% OFF"
            },
            {
                "name": "C-Peptide, Fasting",
                "about": "Shows how much insulin your pancreas is making — helps tell type 1 from type 2 diabetes.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹949",
                "mrp": "₹1,050",
                "discount": "10% OFF"
            },
            {
                "name": "HOMA IR; Insulin Resistance Index",
                "about": "Uses fasting sugar and insulin to check for insulin resistance — common in PCOS and weight gain.",
                "tests": 5,
                "reports": "12 hrs",
                "price": "₹909"
            },
            {
                "name": "Fructosamine",
                "about": "Shows your average blood sugar over the last 2–3 weeks.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹889"
            },
            {
                "name": "GAD-65 AntibodyType I Diabetes",
                "about": "Looks for antibodies linked to type 1 (autoimmune) diabetes.",
                "tests": 1,
                "reports": "3 days",
                "price": "₹6,699"
            }
        ]
    },
    {
        "id": "thyroid",
        "name": "Thyroid",
        "icon": "thyroid",
        "keywords": [
            "thyroid",
            "tsh",
            "t3",
            "t4"
        ],
        "tests": [
            {
                "name": "Thyroid Profile Total (T3, T4 & TSH)",
                "about": "Checks T3, T4 and TSH to see how well your thyroid is working.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹539",
                "mrp": "₹609",
                "discount": "11% OFF"
            },
            {
                "name": "Thyroid Profile Free (FT3, FT4 & TSH)",
                "about": "Checks free thyroid hormones and TSH for a more precise picture of thyroid function.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹939",
                "mrp": "₹1,049",
                "discount": "10% OFF"
            },
            {
                "name": "FT3 & FT4 (Free T3 & Free T4)",
                "about": "Measures the active (free) thyroid hormones to detect an over- or under-active thyroid.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹709",
                "mrp": "₹780",
                "discount": "9% OFF"
            },
            {
                "name": "Triiodothyronine - Total (T3)",
                "about": "Measures total T3 thyroid hormone to check thyroid function.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹179",
                "mrp": "₹240",
                "discount": "25% OFF"
            },
            {
                "name": "Thyroxine - Total (T4)",
                "about": "Measures total T4 thyroid hormone to check thyroid function.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹179",
                "mrp": "₹240",
                "discount": "25% OFF"
            },
            {
                "name": "Thyroxine - Free (FT4)",
                "about": "Measures the active form of T4 to check thyroid function.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹339",
                "mrp": "₹380",
                "discount": "11% OFF"
            },
            {
                "name": "Triiodothyronine - Free (FT3)",
                "about": "Measures the active form of T3 to check thyroid function.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹339",
                "mrp": "₹380",
                "discount": "11% OFF"
            },
            {
                "name": "Anti Thyroid Antibodies Panel",
                "about": "Looks for antibodies that cause autoimmune thyroid problems like Hashimoto's.",
                "tests": 2,
                "reports": "18 hrs",
                "price": "₹2,429",
                "mrp": "₹2,700",
                "discount": "10% OFF"
            },
            {
                "name": "Anti Thyroglobulin Antibody",
                "about": "Detects antibodies against the thyroid, seen in autoimmune thyroid disease.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,259",
                "mrp": "₹1,400",
                "discount": "10% OFF"
            },
            {
                "name": "Thyroglobulin",
                "about": "Mainly used to follow up people treated for thyroid cancer.",
                "tests": 1,
                "reports": "48 hrs",
                "price": "₹1,709",
                "mrp": "₹1,745",
                "discount": "2% OFF"
            },
            {
                "name": "TSH Receptor Antibodies",
                "about": "Detects antibodies that cause an over-active thyroid (Graves' disease).",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹3,869",
                "mrp": "₹4,100",
                "discount": "6% OFF"
            }
        ]
    },
    {
        "id": "heart",
        "name": "Heart & Cholesterol",
        "icon": "heart",
        "keywords": [
            "heart",
            "cholesterol",
            "lipid",
            "cardiac",
            "triglycerides"
        ],
        "tests": [
            {
                "name": "Lipid Profile",
                "about": "Checks cholesterol and triglycerides to assess your heart health.",
                "tests": 8,
                "reports": "12 hrs",
                "price": "₹439"
            },
            {
                "name": "Lipid Profile, Non Fasting",
                "about": "A cholesterol and triglyceride check that can be done without fasting.",
                "tests": 8,
                "reports": "12 hrs",
                "price": "₹399",
                "mrp": "₹699",
                "discount": "43% OFF"
            },
            {
                "name": "Extended Lipid Profile",
                "about": "A detailed cholesterol and fat analysis for a fuller view of heart risk.",
                "tests": 14,
                "reports": "12 hrs",
                "price": "₹2,850"
            },
            {
                "name": "Cholesterol - Total",
                "about": "Measures the total cholesterol in your blood.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹159"
            },
            {
                "name": "Cholesterol - HDL",
                "about": "Measures HDL, the 'good' cholesterol that protects the heart.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹239",
                "mrp": "₹274",
                "discount": "13% OFF"
            },
            {
                "name": "LDL Cholesterol - Direct",
                "about": "Directly measures LDL, the 'bad' cholesterol linked to heart attack and stroke.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹309",
                "mrp": "₹328",
                "discount": "6% OFF"
            },
            {
                "name": "Triglycerides",
                "about": "Measures triglycerides, a blood fat linked to heart disease.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹219",
                "mrp": "₹328",
                "discount": "33% OFF"
            },
            {
                "name": "Lipoprotein (a)",
                "about": "Checks an inherited cholesterol particle that raises heart attack and stroke risk.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹899",
                "mrp": "₹1,000",
                "discount": "10% OFF"
            },
            {
                "name": "Apolipoproteins A1 & B",
                "about": "Measures the proteins that carry cholesterol, for a sharper view of heart risk.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹719"
            },
            {
                "name": "hsCRP (High Sensitive CRP)",
                "about": "Detects low-level inflammation that is linked to heart disease risk.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹719",
                "mrp": "₹800",
                "discount": "10% OFF"
            },
            {
                "name": "High Sensitive Troponin-I, Quantitative",
                "about": "Detects heart muscle damage, such as from a heart attack.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,619",
                "mrp": "₹1,800",
                "discount": "10% OFF"
            },
            {
                "name": "Creatine Kinase MB",
                "about": "Measures an enzyme released when the heart muscle is damaged.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹499"
            },
            {
                "name": "NT-Pro BNP",
                "about": "Helps detect and monitor heart failure.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹3,330",
                "mrp": "₹3,700",
                "discount": "10% OFF"
            },
            {
                "name": "Serum Homocysteine",
                "about": "High levels are linked to heart disease, stroke and low B12 or folate.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹899",
                "mrp": "₹1,133",
                "discount": "21% OFF"
            },
            {
                "name": "Advanced Cardiac Risk Markers",
                "about": "A combined set of markers giving a detailed picture of your heart disease risk.",
                "tests": 6,
                "reports": "12 hrs",
                "price": "₹2,459",
                "mrp": "₹2,499",
                "discount": "2% OFF"
            }
        ]
    },
    {
        "id": "liver",
        "name": "Liver",
        "icon": "liver",
        "keywords": [
            "liver",
            "lft",
            "sgot",
            "sgpt",
            "bilirubin",
            "jaundice"
        ],
        "tests": [
            {
                "name": "LFT (Liver Function Test)",
                "about": "Checks liver enzymes, proteins and bilirubin to assess liver health.",
                "tests": 11,
                "reports": "12 hrs",
                "price": "₹439",
                "mrp": "₹779",
                "discount": "44% OFF"
            },
            {
                "name": "SGPT (Alanine Transaminase)",
                "about": "Measures a liver enzyme that rises in liver damage, fatty liver or hepatitis.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹179",
                "mrp": "₹200",
                "discount": "11% OFF"
            },
            {
                "name": "SGOT (Aspartate Aminotransferase)",
                "about": "Measures an enzyme that rises in liver (and sometimes heart or muscle) damage.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹179",
                "mrp": "₹210",
                "discount": "15% OFF"
            },
            {
                "name": "SGPT & SGOT",
                "about": "Two key liver enzymes together to check for liver damage.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹349",
                "mrp": "₹400",
                "discount": "13% OFF"
            },
            {
                "name": "Bilirubin (Total, Direct and Indirect)",
                "about": "Checks bilirubin levels to look for jaundice and liver or bile problems.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹219",
                "mrp": "₹220",
                "discount": "0% OFF"
            },
            {
                "name": "Alkaline Phosphatase (ALP)",
                "about": "Measures an enzyme linked to liver, bile duct and bone health.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹169",
                "mrp": "₹199",
                "discount": "15% OFF"
            },
            {
                "name": "Gamma Glutamyl Transferase",
                "about": "A liver enzyme that rises with bile duct problems or alcohol use.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹269"
            },
            {
                "name": "Serum Albumin",
                "about": "Measures albumin, a protein made by the liver, to check nutrition and liver or kidney health.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹129",
                "mrp": "₹130",
                "discount": "1% OFF"
            },
            {
                "name": "Protein Total, Serum",
                "about": "Measures total protein in the blood to check nutrition, liver and kidney health.",
                "tests": 4,
                "reports": "12 hrs",
                "price": "₹139",
                "mrp": "₹199",
                "discount": "30% OFF"
            },
            {
                "name": "Hepatitis B Surface Antigen (HBsAg)",
                "about": "Detects an active hepatitis B infection.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹499",
                "mrp": "₹529",
                "discount": "6% OFF"
            },
            {
                "name": "Hepatitis C Virus (HCV) Antibody",
                "about": "Screens for hepatitis C infection.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,439",
                "mrp": "₹1,600",
                "discount": "10% OFF"
            },
            {
                "name": "Hepatitis A Antibody, IgG + IgM",
                "about": "Shows a current or past hepatitis A infection, or immunity from vaccination.",
                "tests": 2,
                "reports": "18 hrs",
                "price": "₹1,299",
                "mrp": "₹1,445",
                "discount": "10% OFF"
            },
            {
                "name": "Hepatitis E Virus, IgM Antibody",
                "about": "Detects a recent hepatitis E infection, a common cause of jaundice.",
                "tests": 1,
                "reports": "48 hrs",
                "price": "₹1,619",
                "mrp": "₹1,800",
                "discount": "10% OFF"
            }
        ]
    },
    {
        "id": "kidney",
        "name": "Kidney & Electrolytes",
        "icon": "kidney",
        "keywords": [
            "kidney",
            "kft",
            "rft",
            "creatinine",
            "urea",
            "electrolytes",
            "sodium",
            "potassium"
        ],
        "tests": [
            {
                "name": "BUN-Urea-Creatinine",
                "about": "Basic kidney check showing how well your kidneys filter waste.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹319",
                "mrp": "₹359",
                "discount": "11% OFF"
            },
            {
                "name": "Serum Creatinine",
                "about": "A key marker of how well your kidneys are working.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹159"
            },
            {
                "name": "Creatinine with eGFR (18 Years & Above)",
                "about": "Creatinine with an estimate of kidney filtering capacity (eGFR) for adults.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹219",
                "mrp": "₹279",
                "discount": "22% OFF"
            },
            {
                "name": "Blood Urea",
                "about": "Measures urea, a waste product, to check kidney function.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹129",
                "mrp": "₹140",
                "discount": "8% OFF"
            },
            {
                "name": "Blood Urea Nitrogen",
                "about": "Measures urea nitrogen in blood to check kidney function.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹129",
                "mrp": "₹160",
                "discount": "19% OFF"
            },
            {
                "name": "Uric Acid, Serum",
                "about": "High uric acid can cause gout and joint pain, and is linked to kidney stones.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹169"
            },
            {
                "name": "Serum Electrolytes",
                "about": "Checks sodium, potassium and chloride — important for kidneys, nerves and heart.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹389",
                "mrp": "₹449",
                "discount": "13% OFF"
            },
            {
                "name": "Sodium",
                "about": "Measures sodium, a salt the body needs for fluid balance, nerves and muscles.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹189",
                "mrp": "₹219",
                "discount": "14% OFF"
            },
            {
                "name": "Potassium",
                "about": "Measures potassium, which keeps the heart and muscles working properly.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹189",
                "mrp": "₹219",
                "discount": "14% OFF"
            },
            {
                "name": "Chloride",
                "about": "Measures chloride, which helps balance fluids and acids in the body.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹139",
                "mrp": "₹170",
                "discount": "18% OFF"
            },
            {
                "name": "Cystatin C",
                "about": "An alternative kidney function marker, useful when creatinine is not reliable.",
                "tests": 1,
                "reports": "36 hrs",
                "price": "₹1,170",
                "mrp": "₹1,300",
                "discount": "10% OFF"
            },
            {
                "name": "Protein/Creatinine Ratio",
                "about": "A urine test that checks for protein leaking from the kidneys.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹449"
            },
            {
                "name": "Kidney Health Screen",
                "about": "A set of blood and urine tests for an overall check of kidney health.",
                "tests": 23,
                "reports": "12 hrs",
                "price": "₹769"
            },
            {
                "name": "Stone Analysis, Kidney calculus",
                "about": "Finds what a passed kidney stone is made of, to help prevent new ones.",
                "tests": 1,
                "reports": "4 days",
                "price": "₹1,079"
            }
        ]
    },
    {
        "id": "vitamins",
        "name": "Vitamins & Minerals",
        "icon": "vitamins",
        "keywords": [
            "vitamin",
            "b12",
            "vitamin d",
            "calcium",
            "deficiency",
            "fatigue",
            "mineral"
        ],
        "tests": [
            {
                "name": "Vitamin D (25-Hydroxy)",
                "about": "Checks vitamin D, needed for strong bones, muscles and immunity.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹549",
                "mrp": "₹1,709",
                "discount": "68% OFF"
            },
            {
                "name": "Vitamin B12",
                "about": "Checks vitamin B12, needed for nerves, energy and healthy blood.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹749",
                "mrp": "₹1,319",
                "discount": "43% OFF"
            },
            {
                "name": "Vitamin B9 (Folic Acid)",
                "about": "Checks folic acid, important for healthy blood and in pregnancy.",
                "tests": 1,
                "reports": "24 hrs",
                "price": "₹1,099"
            },
            {
                "name": "Vitamin D (25-Hydroxy) & Vitamin B12",
                "about": "Checks two of the most common deficiencies — vitamin D and B12 — together.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹1,259",
                "mrp": "₹3,029",
                "discount": "58% OFF"
            },
            {
                "name": "Vitamin D, B12 & Calcium",
                "about": "Checks vitamin D, B12 and calcium for bone strength, nerves and energy.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹1,439",
                "mrp": "₹3,449",
                "discount": "58% OFF"
            },
            {
                "name": "Vitamin Profile",
                "about": "Checks vitamin D, B12 and folate to find common vitamin deficiencies.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹1,619",
                "mrp": "₹2,228",
                "discount": "27% OFF"
            },
            {
                "name": "Vitamin B Complex Profile",
                "about": "Checks several B vitamins (B1, B2, B6, B9, B12) to find deficiencies.",
                "tests": 5,
                "reports": "10 days",
                "price": "₹4,949",
                "mrp": "₹6,000",
                "discount": "18% OFF"
            },
            {
                "name": "Vitamin E - Quantitative",
                "about": "Measures vitamin E, an antioxidant that protects body cells.",
                "tests": 1,
                "reports": "4 days",
                "price": "₹4,049",
                "mrp": "₹4,300",
                "discount": "6% OFF"
            },
            {
                "name": "Serum Calcium",
                "about": "Measures calcium, needed for bones, muscles, nerves and the heart.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹209"
            },
            {
                "name": "Calcium Ionized",
                "about": "Measures the active, free form of calcium for a more precise calcium check.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹539"
            },
            {
                "name": "Magnesium",
                "about": "Measures magnesium, a mineral needed for muscles, nerves and heart rhythm.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹519"
            },
            {
                "name": "Phosphorus, Serum",
                "about": "Measures phosphorus, a mineral linked to bone and kidney health.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹169",
                "mrp": "₹209",
                "discount": "19% OFF"
            },
            {
                "name": "Zinc, Serum",
                "about": "Checks zinc, a mineral that supports immunity, healing and metabolism.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,799",
                "mrp": "₹2,000",
                "discount": "10% OFF"
            },
            {
                "name": "Copper Serum",
                "about": "Measures copper, a mineral needed for blood, nerves and immunity.",
                "tests": 1,
                "reports": "5 days",
                "price": "₹2,099",
                "mrp": "₹2,300",
                "discount": "9% OFF"
            }
        ]
    },
    {
        "id": "hormones",
        "name": "Hormones & Fertility",
        "icon": "hormones",
        "keywords": [
            "hormone",
            "fertility",
            "pcos",
            "pcod",
            "testosterone",
            "pregnancy",
            "amh"
        ],
        "tests": [
            {
                "name": "Serum Prolactin",
                "about": "Checks prolactin, a hormone linked to periods, fertility and breast milk.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹549"
            },
            {
                "name": "LH & FSH",
                "about": "Two hormones that control fertility, periods and sperm production.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹949"
            },
            {
                "name": "Luteinising Hormone",
                "about": "A hormone that controls ovulation in women and testosterone in men.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹499"
            },
            {
                "name": "Follicle Stimulating Hormone",
                "about": "A hormone that controls egg and sperm production.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹499"
            },
            {
                "name": "FSH, LH & Prolactin",
                "about": "Three key fertility hormones together — often advised for irregular periods or PCOS.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹1,429"
            },
            {
                "name": "AMH (Anti-Mullerian Hormone)",
                "about": "Gives an idea of a woman's egg reserve — useful in fertility planning and PCOS.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹2,129",
                "mrp": "₹2,369",
                "discount": "10% OFF"
            },
            {
                "name": "E2 (Estradiol)",
                "about": "Measures estradiol, the main female hormone, for periods, fertility and menopause.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹689",
                "mrp": "₹839",
                "discount": "18% OFF"
            },
            {
                "name": "Progesterone",
                "about": "Checks progesterone to confirm ovulation and support fertility and pregnancy care.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹539",
                "mrp": "₹650",
                "discount": "17% OFF"
            },
            {
                "name": "Testosterone Total",
                "about": "Measures testosterone, the main male hormone, also checked in women with PCOS.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹659"
            },
            {
                "name": "Testosterone Free",
                "about": "Measures the active (free) testosterone in the blood.",
                "tests": 1,
                "reports": "36 hrs",
                "price": "₹1,649"
            },
            {
                "name": "Testosterone Total & Free",
                "about": "Measures both total and free testosterone for a complete picture.",
                "tests": 2,
                "reports": "36 hrs",
                "price": "₹2,199"
            },
            {
                "name": "Dehydroepiandrosterone Sulphate",
                "about": "Checks an adrenal hormone (DHEAS) — often tested in PCOS and excess hair growth.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹989"
            },
            {
                "name": "Sex Hormone Binding Globulin",
                "about": "Measures the protein that carries sex hormones — helps interpret testosterone results.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹2,249",
                "mrp": "₹2,500",
                "discount": "10% OFF"
            },
            {
                "name": "Cortisol, Serum (Morning Sample)",
                "about": "Measures cortisol, the stress hormone, to check the adrenal glands.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹659"
            },
            {
                "name": "PTH (Intact Parathyroid Hormone)",
                "about": "Checks the hormone that controls calcium levels and bone health.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,599",
                "mrp": "₹1,600",
                "discount": "0% OFF"
            },
            {
                "name": "Growth Hormone",
                "about": "Measures growth hormone to check for growth and pituitary problems.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹719",
                "mrp": "₹800",
                "discount": "10% OFF"
            },
            {
                "name": "Urine Pregnancy Test",
                "about": "Detects the pregnancy hormone (hCG) in urine.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹179",
                "mrp": "₹180",
                "discount": "1% OFF"
            },
            {
                "name": "HCG Beta Total Quantitative, Maternal",
                "about": "A blood test that confirms and tracks early pregnancy by measuring hCG.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹769"
            }
        ]
    },
    {
        "id": "fever",
        "name": "Fever & Infections",
        "icon": "fever",
        "keywords": [
            "fever",
            "dengue",
            "infection",
            "malaria",
            "typhoid",
            "covid",
            "viral"
        ],
        "tests": [
            {
                "name": "Dengue Fever NS1 Antigen",
                "about": "Detects dengue early — best done in the first 5 days of fever.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹600"
            },
            {
                "name": "Dengue Fever, IgG & IgM",
                "about": "Detects dengue antibodies to tell a recent infection from a past one.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹1,200"
            },
            {
                "name": "Dengue Fever Antigen NS1, IgG & IgM",
                "about": "A complete dengue check — NS1 antigen plus IgG and IgM antibodies.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹1,800"
            },
            {
                "name": "Malarial Antigen (Vivax & Falciparum) Detection",
                "about": "A quick test to detect the two common types of malaria.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹629",
                "mrp": "₹700",
                "discount": "10% OFF"
            },
            {
                "name": "Widal Test (Slide Agglutination)",
                "about": "A common test to help detect typhoid fever.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹269",
                "mrp": "₹274",
                "discount": "2% OFF"
            },
            {
                "name": "Salmonella Typhi (Typhidot) IgG & IgM",
                "about": "A rapid antibody test to help diagnose typhoid fever.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹749",
                "mrp": "₹910",
                "discount": "18% OFF"
            },
            {
                "name": "Chikungunya, IgM",
                "about": "Detects a recent chikungunya infection.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹599"
            },
            {
                "name": "Scrub Typhus - IgM antibody",
                "about": "Detects scrub typhus, an infection spread by mite bites that causes fever.",
                "tests": 1,
                "reports": "3 days",
                "price": "₹1,079"
            },
            {
                "name": "Leptospira - IgM antibody",
                "about": "Detects leptospirosis, an infection spread through contaminated water or soil.",
                "tests": 1,
                "reports": "3 days",
                "price": "₹1,379"
            },
            {
                "name": "CRP (C-Reactive Protein), Quantitative",
                "about": "Measures CRP, a marker of infection or inflammation in the body.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹379"
            },
            {
                "name": "Procalcitonin",
                "about": "Helps tell a bacterial infection from a viral one in serious illness.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,349",
                "mrp": "₹2,721",
                "discount": "50% OFF"
            },
            {
                "name": "HIV Combo (Antigen And Antibody) Test",
                "about": "A modern screening test for HIV-1 and HIV-2 infection.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹479"
            },
            {
                "name": "RPR (Rapid Plasma Reagin)",
                "about": "A screening blood test for syphilis.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹149",
                "mrp": "₹159",
                "discount": "6% OFF"
            },
            {
                "name": "Mantoux Test",
                "about": "A skin test to check for exposure to tuberculosis (TB).",
                "price": "₹138 onwards"
            },
            {
                "name": "Culture Aerobic Blood (Automated), Adult",
                "about": "Grows bacteria from a blood sample to find a blood infection and the right antibiotic.",
                "tests": 1,
                "reports": "5 days",
                "price": "₹1,039",
                "mrp": "₹1,100",
                "discount": "6% OFF"
            },
            {
                "name": "Helicobacter Pylori, IgG",
                "about": "Detects H. pylori, a stomach bacterium that can cause gastritis and ulcers.",
                "tests": 1,
                "reports": "8 days",
                "price": "₹1,619",
                "mrp": "₹1,800",
                "discount": "10% OFF"
            },
            {
                "name": "TORCH Profile 8 Parameters",
                "about": "Screens for infections that can affect pregnancy and the unborn baby.",
                "tests": 8,
                "reports": "48 hrs",
                "price": "₹2,429",
                "mrp": "₹2,700",
                "discount": "10% OFF"
            }
        ]
    },
    {
        "id": "arthritis",
        "name": "Arthritis & Autoimmune",
        "icon": "arthritis",
        "keywords": [
            "arthritis",
            "joint",
            "autoimmune",
            "rheumatoid",
            "uric acid",
            "gout"
        ],
        "tests": [
            {
                "name": "Rheumatoid Factor - Quantitative",
                "about": "Helps diagnose rheumatoid arthritis and other autoimmune conditions.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹459",
                "mrp": "₹549",
                "discount": "16% OFF"
            },
            {
                "name": "Anti-CCP Antibody",
                "about": "A specific test that helps confirm rheumatoid arthritis.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,710",
                "mrp": "₹1,900",
                "discount": "10% OFF"
            },
            {
                "name": "Anti Nuclear Antibody, EIA",
                "about": "Screens for autoimmune diseases such as lupus.",
                "tests": 1,
                "reports": "39 hrs",
                "price": "₹719"
            },
            {
                "name": "Anti ds-DNA Antibody, EIA",
                "about": "Helps diagnose and monitor lupus (SLE).",
                "tests": 1,
                "reports": "8 days",
                "price": "₹1,169",
                "mrp": "₹1,300",
                "discount": "10% OFF"
            },
            {
                "name": "HLA - B27 Detection by Flowcytometry",
                "about": "Checks for a gene marker linked to ankylosing spondylitis and back stiffness.",
                "tests": 1,
                "reports": "48 hrs",
                "price": "₹2,159"
            },
            {
                "name": "Anti Streptolysin O Titer",
                "about": "Shows a recent strep throat infection — helpful in rheumatic fever and joint pain.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹539",
                "mrp": "₹600",
                "discount": "10% OFF"
            },
            {
                "name": "C3 Complement",
                "about": "Measures an immune system protein — used in lupus and kidney inflammation.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹629",
                "mrp": "₹750",
                "discount": "16% OFF"
            },
            {
                "name": "C4 Complement",
                "about": "Measures an immune system protein — used in autoimmune diseases like lupus.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹629",
                "mrp": "₹800",
                "discount": "21% OFF"
            },
            {
                "name": "Rheumatoid Arthritis Profile",
                "about": "A set of tests to help detect rheumatoid arthritis.",
                "tests": 10,
                "reports": "48 hrs",
                "price": "₹9,049",
                "mrp": "₹10,860",
                "discount": "17% OFF"
            }
        ]
    },
    {
        "id": "allergy",
        "name": "Allergy",
        "icon": "allergy",
        "keywords": [
            "allergy",
            "ige",
            "allergic"
        ],
        "tests": [
            {
                "name": "Total IgE",
                "about": "Shows your overall allergy level — a starting test for allergies.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹889",
                "mrp": "₹989",
                "discount": "10% OFF"
            },
            {
                "name": "Allergy Panel - Animal",
                "about": "Checks for allergies to pets and other animals such as cats and dogs.",
                "tests": 5,
                "reports": "3 days",
                "price": "₹3,469",
                "mrp": "₹3,800",
                "discount": "9% OFF"
            },
            {
                "name": "Allergy Dust Mite Panel",
                "about": "Checks for allergy to house dust mites, a common cause of sneezing and asthma.",
                "tests": 4,
                "reports": "48 hrs",
                "price": "₹1,620",
                "mrp": "₹1,800",
                "discount": "10% OFF"
            },
            {
                "name": "Allergy Panel - Nuts",
                "about": "Checks for allergies to peanuts and other common nuts.",
                "tests": 9,
                "reports": "3 days",
                "price": "₹4,859",
                "mrp": "₹6,240",
                "discount": "22% OFF"
            },
            {
                "name": "Allergy Panel - Milk & Milk Products",
                "about": "Checks for allergy to milk proteins.",
                "tests": 7,
                "reports": "4 days",
                "price": "₹3,799",
                "mrp": "₹3,999",
                "discount": "5% OFF"
            },
            {
                "name": "Allergy Vegetarian Panel Basic",
                "about": "Checks for allergies to common vegetarian foods.",
                "tests": 8,
                "reports": "48 hrs",
                "price": "₹3,870",
                "mrp": "₹4,300",
                "discount": "10% OFF"
            },
            {
                "name": "Allergy - Non-vegetarian Panel, ImmunoCAP",
                "about": "Checks for allergies to common non-vegetarian foods like eggs, fish and meat.",
                "tests": 11,
                "reports": "48 hrs",
                "price": "₹6,999",
                "mrp": "₹7,800",
                "discount": "10% OFF"
            },
            {
                "name": "Allergy Panel - Tree Pollen",
                "about": "Checks for allergy to tree pollen, a cause of seasonal sneezing and asthma.",
                "tests": 4,
                "reports": "3 days",
                "price": "₹3,729",
                "mrp": "₹3,800",
                "discount": "2% OFF"
            }
        ]
    },
    {
        "id": "cancer",
        "name": "Cancer Markers",
        "icon": "cancer",
        "keywords": [
            "cancer",
            "tumour",
            "tumor",
            "marker",
            "psa",
            "ca 125"
        ],
        "tests": [
            {
                "name": "PSA (Prostate Specific Antigen) Total",
                "about": "A prostate health check — screens for prostate enlargement, inflammation or cancer.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹879"
            },
            {
                "name": "Prostate Specific Antigen (Free) PSA",
                "about": "Used with total PSA to tell prostate cancer from other prostate problems.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹769",
                "mrp": "₹850",
                "discount": "10% OFF"
            },
            {
                "name": "PSA Profile",
                "about": "Total and free PSA together for a fuller prostate check.",
                "tests": 3,
                "reports": "18 hrs",
                "price": "₹1,380",
                "mrp": "₹1,429",
                "discount": "3% OFF"
            },
            {
                "name": "CA125 (Cancer Antigen 125)",
                "about": "A marker mainly used to monitor ovarian cancer.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,299"
            },
            {
                "name": "CA15.3",
                "about": "A marker mainly used to monitor breast cancer.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,349",
                "mrp": "₹1,500",
                "discount": "10% OFF"
            },
            {
                "name": "CA19.9",
                "about": "A marker mainly used to monitor pancreatic and some digestive cancers.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹1,349",
                "mrp": "₹1,500",
                "discount": "10% OFF"
            },
            {
                "name": "Carcino Embryonic Antigen",
                "about": "A marker mainly used to monitor bowel (colorectal) cancer.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹669",
                "mrp": "₹740",
                "discount": "10% OFF"
            },
            {
                "name": "Alpha Feto Protein, Tumour Marker",
                "about": "A marker used for liver and certain other cancers.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹809",
                "mrp": "₹900",
                "discount": "10% OFF"
            },
            {
                "name": "Cancer Marker Profile - Male",
                "about": "A set of common tumour markers for men, for risk assessment and follow-up.",
                "tests": 31,
                "reports": "3 days",
                "price": "₹5,290"
            },
            {
                "name": "Cancer Marker Profile - Female",
                "about": "A set of common tumour markers for women, for risk assessment and follow-up.",
                "tests": 29,
                "reports": "48 hrs",
                "price": "₹3,619",
                "mrp": "₹5,040",
                "discount": "28% OFF"
            }
        ]
    },
    {
        "id": "urine",
        "name": "Urine Tests",
        "icon": "urine",
        "keywords": [
            "urine"
        ],
        "tests": [
            {
                "name": "Urine R/M (Urine Routine & Microscopy)",
                "about": "A routine urine check for infection, kidney problems and diabetes.",
                "tests": 19,
                "reports": "12 hrs",
                "price": "₹129"
            },
            {
                "name": "Urine Protein (Albumin), Random",
                "about": "Checks for protein leaking into the urine, an early sign of kidney trouble.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹129"
            },
            {
                "name": "Microalbumin Creatinine Ratio, Urine",
                "about": "Detects early kidney damage — recommended yearly for people with diabetes or high BP.",
                "tests": 3,
                "reports": "12 hrs",
                "price": "₹659",
                "mrp": "₹749",
                "discount": "12% OFF"
            },
            {
                "name": "Urine Creatinine, Random",
                "about": "Measures creatinine in urine to help assess kidney function.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹229",
                "mrp": "₹250",
                "discount": "8% OFF"
            },
            {
                "name": "Urine Ketone, Qualitative",
                "about": "Checks urine for ketones — seen in uncontrolled diabetes, fasting or dieting.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹109",
                "mrp": "₹150",
                "discount": "27% OFF"
            }
        ]
    },
    {
        "id": "coagulation",
        "name": "Coagulation",
        "icon": "coagulation",
        "keywords": [
            "coagulation",
            "clotting",
            "pt inr",
            "bleeding",
            "d-dimer"
        ],
        "tests": [
            {
                "name": "PT INR (Prothrombin Time with INR)",
                "about": "Checks how fast blood clots — essential if you take blood thinners.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹379"
            },
            {
                "name": "Activated Partial Thromboplastin Time",
                "about": "Checks the blood's ability to clot, before surgery or for unexplained bleeding.",
                "tests": 1,
                "reports": "12 hrs",
                "price": "₹499",
                "mrp": "₹500",
                "discount": "0% OFF"
            },
            {
                "name": "Coagulation Profile (PT/INR & aPTT)",
                "about": "Key clotting tests together — often advised before surgery.",
                "tests": 2,
                "reports": "12 hrs",
                "price": "₹869",
                "mrp": "₹960",
                "discount": "9% OFF"
            },
            {
                "name": "D-Dimer",
                "about": "Helps rule out a blood clot in the legs or lungs.",
                "tests": 1,
                "reports": "18 hrs",
                "price": "₹359",
                "mrp": "₹400",
                "discount": "10% OFF"
            },
            {
                "name": "Fibrinogen",
                "about": "Measures a protein needed for blood clotting.",
                "tests": 1,
                "reports": "48 hrs",
                "price": "₹679",
                "mrp": "₹781",
                "discount": "13% OFF"
            }
        ]
    }
];
