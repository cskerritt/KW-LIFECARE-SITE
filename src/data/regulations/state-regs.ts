import type { StateRegulation } from "../../types";

export const stateRegulations: StateRegulation[] = [
  // Alabama
  {
    stateSlug: "alabama",
    vocationalRehabAgency: "Alabama Department of Rehabilitation Services (ADRS)",
    licensingRequirements: "No state licensure required for vocational expert witnesses. CRC, CVE, ABVE-D credentials recognized. Expert qualification governed by Alabama Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Ala. Code § 21-3-1 et seq. (Rehabilitation Services)",
      "Ala. R. Evid. 702 (Testimony by Experts)",
      "Ala. Code § 25-5-1 et seq. (Workers' Compensation)",
    ],
    notableRules: "Alabama follows the Daubert standard for expert testimony admissibility. Trial courts serve as gatekeepers under Ex parte General Motors Corp., 769 So. 2d 903 (Ala. 1999). Frye previously applied; Daubert adopted in 1996.",
  },
  // Alaska
  {
    stateSlug: "alaska",
    vocationalRehabAgency: "Alaska Division of Vocational Rehabilitation (DVR)",
    licensingRequirements: "No state licensure required for vocational expert witnesses. CRC credential strongly preferred. Expert qualification under Alaska Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Alaska Stat. § 23.15.010 et seq. (Vocational Rehabilitation)",
      "Alaska R. Evid. 702 (Testimony by Experts)",
      "Alaska Stat. § 23.30.001 et seq. (Workers' Compensation)",
    ],
    notableRules: "Alaska adopted the Daubert standard. Courts follow federal Daubert analysis for admissibility of expert scientific and technical testimony. Vocational experts in workers' compensation proceedings must provide detailed labor market information.",
  },
  // Arizona
  {
    stateSlug: "arizona",
    vocationalRehabAgency: "Arizona Division of Vocational Rehabilitation (AZVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC and CVE credentials recognized. Expert qualification under Arizona Rules of Evidence Rule 702.",
    relevantStatutes: [
      "A.R.S. § 23-1041 et seq. (Workers' Compensation)",
      "A.R.S. § 38-651 et seq. (Vocational Rehabilitation)",
      "Ariz. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Arizona follows the Daubert standard as adopted in Logerquist v. McVey, 196 Ariz. 470 (2000) for non-scientific testimony. Arizona rejects Daubert for science that is not novel, applying standard reliability analysis. Industrial Commission vocational experts must follow specific reporting protocols.",
  },
  // Arkansas
  {
    stateSlug: "arkansas",
    vocationalRehabAgency: "Arkansas Rehabilitation Services (ARS)",
    licensingRequirements: "No state licensure required for vocational expert witnesses. CRC and ABVE credentials recognized. Expert qualification governed by Arkansas Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Ark. Code Ann. § 11-9-101 et seq. (Workers' Compensation)",
      "Ark. Code Ann. § 20-79-201 et seq. (Vocational Rehabilitation)",
      "Ark. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Arkansas applies the Daubert standard for expert witness admissibility. Courts require vocational experts to demonstrate that their methods are based on sufficient facts, reliable principles, and appropriate application to the case facts.",
  },
  // California
  {
    stateSlug: "california",
    vocationalRehabAgency: "California Department of Rehabilitation (DOR)",
    licensingRequirements: "No state licensure required specifically for vocational expert witnesses. CRC credential widely recognized. California has no mandatory credentialing statute; experts qualified by court under Evidence Code § 720.",
    relevantStatutes: [
      "Cal. Lab. Code § 139.5 (Vocational Expert Reports in Workers' Comp)",
      "Cal. Evid. Code § 720 (Expert Witness Qualification)",
      "Cal. Welf. & Inst. Code § 19000 et seq. (DOR Programs)",
    ],
    notableRules: "California uses the Sargon standard (Sargon Enterprises, Inc. v. University of Southern California, 55 Cal. 4th 747 (2012)) for general expert admissibility: courts exclude speculative or unsupported expert opinions. For novel scientific evidence, California retains the Kelly/Frye general acceptance standard, rejecting Daubert. Workers' compensation vocational experts must comply with California Code of Regulations Title 8 reporting requirements.",
  },
  // Colorado
  {
    stateSlug: "colorado",
    vocationalRehabAgency: "Colorado Division of Vocational Rehabilitation (DVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Colorado Rules of Evidence Rule 702.",
    relevantStatutes: [
      "C.R.S. § 8-40-101 et seq. (Workers' Compensation)",
      "C.R.S. § 26-8.5-101 et seq. (Vocational Rehabilitation)",
      "Colo. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Colorado adopted Daubert in People v. Shreck, 22 P.3d 68 (Colo. 2001). Trial courts assess reliability and relevance of expert testimony. Division of Workers' Compensation has specific rules for vocational rehabilitation providers and reporting.",
  },
  // Connecticut
  {
    stateSlug: "connecticut",
    vocationalRehabAgency: "Connecticut Bureau of Rehabilitation Services (BRS) / Bureau of Education and Services for the Blind (BESB)",
    licensingRequirements: "No state licensure specifically for vocational expert witnesses. CRC credential widely used. Expert qualification governed by Connecticut Code of Evidence § 7-2.",
    relevantStatutes: [
      "Conn. Gen. Stat. § 31-275 et seq. (Workers' Compensation)",
      "Conn. Gen. Stat. § 17b-650 et seq. (Vocational Rehabilitation)",
      "Conn. Code Evid. § 7-2 (Expert Witnesses)",
    ],
    notableRules: "Connecticut retains a modified Frye standard for expert testimony. Under State v. Porter, 241 Conn. 57 (1997), Connecticut requires both general scientific acceptance (Frye) and reliability analysis (Daubert-like) for novel scientific evidence. Non-scientific expert testimony follows standard helpfulness analysis.",
  },
  // Delaware
  {
    stateSlug: "delaware",
    vocationalRehabAgency: "Delaware Division of Vocational Rehabilitation (DVR)",
    licensingRequirements: "No state licensure required for vocational expert witnesses. CRC and CVE credentials recognized. Expert qualification under Delaware Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Del. Code Ann. tit. 19, § 2301 et seq. (Workers' Compensation)",
      "Del. Code Ann. tit. 29, § 7901 et seq. (Vocational Rehabilitation)",
      "Del. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Delaware adopted the Daubert standard. Courts apply reliability and relevance gatekeeping for expert testimony. Industrial Accident Board proceedings often require vocational evaluations for loss of earning capacity.",
  },
  // District of Columbia
  {
    stateSlug: "district-of-columbia",
    vocationalRehabAgency: "DC Department on Disability Services, Vocational Rehabilitation Services (VRS)",
    licensingRequirements: "No specific licensure for vocational expert witnesses in DC. CRC credential recognized. Expert qualification governed by DC Rules of Evidence Rule 702.",
    relevantStatutes: [
      "D.C. Code § 32-1501 et seq. (Workers' Compensation)",
      "D.C. Code § 32-1501 et seq. (Disability Services)",
      "D.C. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "DC follows the Frye standard for novel scientific evidence, as established in Frye v. United States, 293 F. 1013 (D.C. Cir. 1923), the original Frye case. DC Superior Court maintains the general acceptance test for new scientific methods. Non-scientific expert opinion follows general helpfulness analysis.",
  },
  // Florida
  {
    stateSlug: "florida",
    vocationalRehabAgency: "Florida Division of Vocational Rehabilitation (VR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential widely recognized. Expert qualification governed by Florida Statutes § 90.702 and Florida Evidence Code.",
    relevantStatutes: [
      "Fla. Stat. § 440.01 et seq. (Workers' Compensation)",
      "Fla. Stat. § 413.001 et seq. (Vocational Rehabilitation)",
      "Fla. Stat. § 90.702 (Testimony by Experts)",
    ],
    notableRules: "Florida adopted a Daubert standard via statutory amendment in 2013 (§ 90.702), replacing Frye. Florida Supreme Court initially resisted but now applies Daubert. Vocational experts in workers' compensation must follow Florida Administrative Code Rule 60Q-6 for independent medical/vocational examinations.",
  },
  // Georgia
  {
    stateSlug: "georgia",
    vocationalRehabAgency: "Georgia Vocational Rehabilitation Agency (GVRA)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC and CVE credentials recognized. Expert qualification under Georgia Rules of Evidence § 24-7-702.",
    relevantStatutes: [
      "O.C.G.A. § 34-9-1 et seq. (Workers' Compensation)",
      "O.C.G.A. § 37-2-1 et seq. (Vocational Rehabilitation Services)",
      "O.C.G.A. § 24-7-702 (Testimony by Experts)",
    ],
    notableRules: "Georgia adopted Daubert in 2013 through Georgia Evidence Code § 24-7-702. Courts now apply federal Daubert reliability and relevance gatekeeping. Previously applied the Harper standard (general acceptance). Vocational experts in workers' compensation proceedings must provide job availability analysis.",
  },
  // Hawaii
  {
    stateSlug: "hawaii",
    vocationalRehabAgency: "Hawaii Division of Vocational Rehabilitation (DVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Hawaii Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Haw. Rev. Stat. § 386-1 et seq. (Workers' Compensation)",
      "Haw. Rev. Stat. § 347-1 et seq. (Vocational Rehabilitation)",
      "Haw. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Hawaii follows the Daubert standard. Courts apply reliability gatekeeping for expert testimony under State v. Vliet, 95 Haw. 94 (2001). Workers' compensation vocational rehabilitation carries significant weight in determining permanent disability.",
  },
  // Idaho
  {
    stateSlug: "idaho",
    vocationalRehabAgency: "Idaho Division of Vocational Rehabilitation (IDVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Idaho Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Idaho Code § 72-101 et seq. (Workers' Compensation)",
      "Idaho Code § 33-3401 et seq. (Vocational Rehabilitation)",
      "Idaho R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Idaho adopted Daubert in State v. Parkinson, 909 P.2d 647 (Idaho Ct. App. 1996) and further refined in Weeks v. Eastern Idaho Health Services, 143 Idaho 834 (2007). Idaho Industrial Commission requires vocational evaluation reports with specific elements for workers' compensation hearings.",
  },
  // Illinois
  {
    stateSlug: "illinois",
    vocationalRehabAgency: "Illinois Division of Rehabilitation Services (DRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC and ABVE credentials recognized. Expert qualification under Illinois Rules of Evidence Rule 702.",
    relevantStatutes: [
      "820 ILCS 305/1 et seq. (Workers' Compensation Act)",
      "215 ILCS 5/155.36 (Vocational Rehabilitation in Insurance)",
      "Ill. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Illinois follows a Frye-based standard for novel scientific evidence under Frye v. United States as interpreted in Donaldson v. Central Illinois Public Service Co., 199 Ill. 2d 63 (2002). Non-scientific expert testimony is evaluated under a relevance and foundation standard. Illinois Workers' Compensation Commission has specific vocational rehabilitation rules under 50 Ill. Adm. Code 7110.",
  },
  // Indiana
  {
    stateSlug: "indiana",
    vocationalRehabAgency: "Indiana Vocational Rehabilitation Services (VRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Indiana Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Ind. Code § 22-3-2-1 et seq. (Workers' Compensation)",
      "Ind. Code § 12-12-1-1 et seq. (Vocational Rehabilitation)",
      "Ind. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Indiana adopted Daubert in Indiana Evidence Rule 702 and McGilly v. State, 749 N.E.2d 1289 (Ind. App. 2001). Courts require scientific reliability and relevance for expert opinions. Worker's compensation hearings before the Indiana Workers' Compensation Board require vocational evidence for permanent partial impairment determinations.",
  },
  // Iowa
  {
    stateSlug: "iowa",
    vocationalRehabAgency: "Iowa Vocational Rehabilitation Services (IVRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Iowa Rules of Evidence Rule 5.702.",
    relevantStatutes: [
      "Iowa Code § 85.1 et seq. (Workers' Compensation)",
      "Iowa Code § 259A.1 et seq. (Vocational Rehabilitation Services)",
      "Iowa R. Evid. 5.702 (Testimony by Experts)",
    ],
    notableRules: "Iowa follows a modified Daubert standard as established in Leaf v. Goodyear Tire & Rubber Co., 590 N.W.2d 525 (Iowa 1999). Courts examine whether expert testimony is based on sufficient facts, reliable methods, and appropriate application. Iowa Workers' Compensation Commissioner decisions rely heavily on vocational expert opinions for industrial disability determinations.",
  },
  // Kansas
  {
    stateSlug: "kansas",
    vocationalRehabAgency: "Kansas Vocational Rehabilitation (KVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Kansas Rules of Evidence K.S.A. 60-456.",
    relevantStatutes: [
      "K.S.A. § 44-501 et seq. (Workers' Compensation)",
      "K.S.A. § 39-3501 et seq. (Vocational Rehabilitation)",
      "K.S.A. § 60-456 (Testimony of Experts)",
    ],
    notableRules: "Kansas follows the Frye general acceptance standard for novel scientific testimony under State v. Coyote, 268 Kan. 796 (2000). Non-novel expert testimony is subject to a relevance and reliability standard. Kansas workers' compensation vocational rehabilitation is governed by specific administrative regulations.",
  },
  // Kentucky
  {
    stateSlug: "kentucky",
    vocationalRehabAgency: "Kentucky Office of Vocational Rehabilitation (OVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC and CVE credentials recognized. Expert qualification governed by Kentucky Rules of Evidence Rule 702.",
    relevantStatutes: [
      "KRS § 342.001 et seq. (Workers' Compensation)",
      "KRS § 151B.280 et seq. (Vocational Rehabilitation)",
      "Ky. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Kentucky adopted Daubert in Daubert v. Merrell Dow Pharmaceuticals, Inc. as reflected in Toyota Motor Manufacturing, Kentucky, Inc. v. Williams and in Mitchell v. Commonwealth, 908 S.W.2d 100 (Ky. 1995). Workers' compensation proceedings before ALJs require functional capacity and vocational evaluations for occupational disability determinations.",
  },
  // Louisiana
  {
    stateSlug: "louisiana",
    vocationalRehabAgency: "Louisiana Rehabilitation Services (LRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Louisiana Code of Evidence Art. 702 governs expert qualifications.",
    relevantStatutes: [
      "La. R.S. § 23:1021 et seq. (Workers' Compensation)",
      "La. R.S. § 36:477 et seq. (Rehabilitation Services)",
      "La. Code Evid. Art. 702 (Testimony by Experts)",
    ],
    notableRules: "Louisiana applies Daubert under State v. Foret, 628 So. 2d 1116 (La. 1993) and Cheairs v. State ex rel. DOTD, 861 So. 2d 536 (La. 2003). Courts serve as gatekeepers for expert testimony reliability. Louisiana workers' compensation offices of workers' compensation administration require vocational evaluations for vocational rehabilitation disputes.",
  },
  // Maine
  {
    stateSlug: "maine",
    vocationalRehabAgency: "Maine Bureau of Rehabilitation Services (BRS) / Division for the Blind and Visually Impaired",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification governed by Maine Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Me. Rev. Stat. tit. 39-A, § 101 et seq. (Workers' Compensation)",
      "Me. Rev. Stat. tit. 26, § 1401 et seq. (Vocational Rehabilitation)",
      "Me. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Maine follows Daubert. Maine Workers' Compensation Board relies on vocational expert testimony for loss of earning capacity determinations. Vocational rehabilitation coordinators must be approved by the Workers' Compensation Board.",
  },
  // Maryland
  {
    stateSlug: "maryland",
    vocationalRehabAgency: "Maryland Division of Rehabilitation Services (DORS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential widely recognized. Expert qualification under Maryland Rules 5-702.",
    relevantStatutes: [
      "Md. Code Ann., Lab. & Empl. § 9-101 et seq. (Workers' Compensation)",
      "Md. Code Ann., Educ. § 21-301 et seq. (Rehabilitation Services)",
      "Md. Rule 5-702 (Testimony by Expert Witnesses)",
    ],
    notableRules: "Maryland follows the Frye-Reed standard for novel scientific testimony. Under Rochkind v. Stevenson, 471 Md. 1 (2020), Maryland adopted Daubert, replacing the longstanding Frye-Reed test. This is a recent shift (2020) from general acceptance to reliability-based gatekeeping.",
  },
  // Massachusetts
  {
    stateSlug: "massachusetts",
    vocationalRehabAgency: "Massachusetts Rehabilitation Commission (MRC)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Massachusetts Guide to Evidence § 702.",
    relevantStatutes: [
      "M.G.L. c. 152, § 1 et seq. (Workers' Compensation)",
      "M.G.L. c. 6, § 74 et seq. (Rehabilitation Commission)",
      "Mass. Guide to Evidence § 702 (Expert Opinion)",
    ],
    notableRules: "Massachusetts follows a Frye-based standard (Commonwealth v. Lanigan, 419 Mass. 15 (1994)) for novel scientific evidence but has moved toward a reliability standard. Courts consider the Daubert factors as guidance. Industrial Accident Reviewing Board proceedings require vocational evidence for earning capacity determinations.",
  },
  // Michigan
  {
    stateSlug: "michigan",
    vocationalRehabAgency: "Michigan Bureau of Services for Blind Persons / Rehabilitation Services",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential widely recognized. Expert qualification under Michigan Rules of Evidence Rule 702.",
    relevantStatutes: [
      "MCL § 418.101 et seq. (Workers' Disability Compensation)",
      "MCL § 395.81 et seq. (Michigan Rehabilitation Services)",
      "Mich. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Michigan follows a modified Daubert standard under Gilbert v. DaimlerChrysler Corp., 470 Mich. 749 (2004). Courts require reliable methodology and appropriate application. Workers' Disability Compensation Agency requires vocational rehabilitation services and expert evaluations for wage loss claims.",
  },
  // Minnesota
  {
    stateSlug: "minnesota",
    vocationalRehabAgency: "Minnesota Vocational Rehabilitation Services (VRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Minnesota Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Minn. Stat. § 176.001 et seq. (Workers' Compensation)",
      "Minn. Stat. § 268A.01 et seq. (Vocational Rehabilitation)",
      "Minn. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Minnesota follows the Frye-Mack standard for novel scientific evidence as established in State v. Mack, 292 N.W.2d 764 (Minn. 1980). General scientific acceptance is required. Non-scientific expert testimony uses a helpfulness and foundation analysis. Workers' compensation qualified rehabilitation consultants must be licensed under Minn. Stat. § 176.102.",
  },
  // Mississippi
  {
    stateSlug: "mississippi",
    vocationalRehabAgency: "Mississippi Department of Rehabilitation Services (MDRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Mississippi Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Miss. Code Ann. § 71-3-1 et seq. (Workers' Compensation)",
      "Miss. Code Ann. § 37-33-1 et seq. (Vocational Rehabilitation)",
      "Miss. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Mississippi follows the Daubert standard under Mississippi Transportation Commission v. McLemore, 863 So. 2d 31 (Miss. 2003). Trial courts serve as gatekeepers for expert reliability and relevance. Workers' compensation commission proceedings consider vocational expert opinions for permanent disability determinations.",
  },
  // Missouri
  {
    stateSlug: "missouri",
    vocationalRehabAgency: "Missouri Division of Vocational Rehabilitation (MO DVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Missouri Supreme Court Rule 56.01 and Evidence Code.",
    relevantStatutes: [
      "Mo. Rev. Stat. § 287.010 et seq. (Workers' Compensation)",
      "Mo. Rev. Stat. § 178.900 et seq. (Vocational Rehabilitation)",
      "Mo. Rev. Stat. § 490.065 (Expert Testimony)",
    ],
    notableRules: "Missouri follows the Daubert standard under § 490.065 RSMo (adopted 2017), replacing the prior general acceptance standard. Trial courts assess reliability and relevance of expert testimony. Division of Workers' Compensation hearings rely on vocational expert opinions for total disability and fund claims.",
  },
  // Montana
  {
    stateSlug: "montana",
    vocationalRehabAgency: "Montana Vocational Rehabilitation (MVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification governed by Montana Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Mont. Code Ann. § 39-71-101 et seq. (Workers' Compensation)",
      "Mont. Code Ann. § 53-7-101 et seq. (Vocational Rehabilitation)",
      "Mont. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Montana follows Daubert as adopted in State v. Clifford, 2005 MT 219. Courts apply reliability and relevance gatekeeping. Workers' Compensation Court of Montana places significant weight on vocational rehabilitation expert opinions for permanent total disability claims.",
  },
  // Nebraska
  {
    stateSlug: "nebraska",
    vocationalRehabAgency: "Nebraska Vocational Rehabilitation (NE VR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Nebraska Rules of Evidence Neb. Rev. Stat. § 27-702.",
    relevantStatutes: [
      "Neb. Rev. Stat. § 48-101 et seq. (Workers' Compensation)",
      "Neb. Rev. Stat. § 79-3601 et seq. (Vocational Rehabilitation)",
      "Neb. Rev. Stat. § 27-702 (Testimony by Experts)",
    ],
    notableRules: "Nebraska follows the Daubert standard under Schafersman v. Agland Coop, 262 Neb. 215 (2001). Courts require reliable methodology for expert testimony admissibility. Nebraska Workers' Compensation Court considers vocational expert testimony for loss of earning capacity determinations.",
  },
  // Nevada
  {
    stateSlug: "nevada",
    vocationalRehabAgency: "Nevada Bureau of Vocational Rehabilitation (NBVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Nevada Rules of Evidence Rule 702.",
    relevantStatutes: [
      "NRS § 616A.010 et seq. (Industrial Insurance)",
      "NRS § 615.010 et seq. (Vocational Rehabilitation)",
      "Nev. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Nevada follows Daubert under Hallmark v. Eldridge, 189 P.3d 646 (Nev. 2008). Courts serve as gatekeepers for expert reliability. Nevada requires vocational rehabilitation evaluations in workers' compensation cases involving permanent total disability; certified rehabilitation counselors designated by the Nevada system.",
  },
  // New Hampshire
  {
    stateSlug: "new-hampshire",
    vocationalRehabAgency: "New Hampshire Bureau of Vocational Rehabilitation (BVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification governed by New Hampshire Rules of Evidence Rule 702.",
    relevantStatutes: [
      "RSA § 281-A:1 et seq. (Workers' Compensation)",
      "RSA § 186-B:1 et seq. (Vocational Rehabilitation)",
      "N.H. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "New Hampshire follows a Daubert-influenced reliability standard. Under State v. Daoud, 141 N.H. 142 (1996), New Hampshire courts examine scientific validity and reliability. Non-scientific expert testimony uses a helpfulness and foundation analysis. Workers' compensation appeals require documented vocational evidence.",
  },
  // New Jersey
  {
    stateSlug: "new-jersey",
    vocationalRehabAgency: "New Jersey Division of Vocational Rehabilitation Services (DVRS)",
    licensingRequirements: "No mandatory state licensure for vocational expert witnesses. LRC (Licensed Rehabilitation Counselor) credential recognized under N.J.A.C. 13:44C. CRC credential widely used. Expert qualification governed by N.J.R.E. 702.",
    relevantStatutes: [
      "N.J.S.A. § 34:15-1 et seq. (Workers' Compensation)",
      "N.J.S.A. § 30:6D-1 et seq. (Division of Developmental Disabilities)",
      "N.J.R.E. 702 (Testimony by Experts)",
    ],
    notableRules: "New Jersey applies a modified Daubert standard. Under In re Net-Care, Inc., 341 N.J. Super. 66 (2001) and Rubanick v. Witco Chemical Corp., 125 N.J. 421 (1991), courts require general acceptance OR demonstrated reliability of methodology. Workers' compensation proceedings use vocational experts to assess work capacity and job availability.",
  },
  // New Mexico
  {
    stateSlug: "new-mexico",
    vocationalRehabAgency: "New Mexico Division of Vocational Rehabilitation (NMDVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under New Mexico Rules of Evidence Rule 11-702.",
    relevantStatutes: [
      "NMSA § 52-1-1 et seq. (Workers' Compensation)",
      "NMSA § 28-17-1 et seq. (Vocational Rehabilitation Act)",
      "N.M. R. Evid. 11-702 (Testimony by Experts)",
    ],
    notableRules: "New Mexico follows Daubert under State v. Torres, 1999-NMSC-010. Courts assess reliability and relevance of expert testimony. Workers' Compensation Administration requires vocational evaluations for permanent partial disability determinations using scheduled vs. unscheduled injuries analysis.",
  },
  // New York
  {
    stateSlug: "new-york",
    vocationalRehabAgency: "ACCES-VR (Adult Career and Continuing Education Services – Vocational Rehabilitation)",
    licensingRequirements: "No mandatory state licensure specific to vocational expert witnesses. CRC credential widely recognized. Expert qualification governed by CPLR § 4515 and common law. No specific VE licensing statute.",
    relevantStatutes: [
      "N.Y. Workers' Comp. Law § 1 et seq. (Workers' Compensation)",
      "N.Y. Educ. Law § 1001 et seq. (Special Education and Rehabilitation)",
      "CPLR § 4515 (Expert Witness Standard)",
    ],
    notableRules: "New York retains the Frye standard for novel scientific evidence under People v. Wesley, 83 N.Y.2d 417 (1994). New York courts require general acceptance in the relevant scientific community for novel scientific methods. Non-scientific vocational expert testimony is evaluated under standard foundation and relevance analysis. Workers' Compensation Board hearings require vocational rehabilitation evidence for labor market attachment determinations.",
  },
  // North Carolina
  {
    stateSlug: "north-carolina",
    vocationalRehabAgency: "North Carolina Division of Vocational Rehabilitation Services (DVRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification governed by North Carolina Rules of Evidence Rule 702.",
    relevantStatutes: [
      "N.C. Gen. Stat. § 97-1 et seq. (Workers' Compensation)",
      "N.C. Gen. Stat. § 143B-150 et seq. (Vocational Rehabilitation)",
      "N.C. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "North Carolina follows a modified Daubert standard as enacted through N.C. Rule 702(a) amendments in 2011. Courts assess reliability of methodology and application. North Carolina Industrial Commission requires vocational rehabilitation providers to follow specific rules for vocational assessments.",
  },
  // North Dakota
  {
    stateSlug: "north-dakota",
    vocationalRehabAgency: "North Dakota Vocational Rehabilitation (NDVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under North Dakota Rules of Evidence Rule 702.",
    relevantStatutes: [
      "N.D. Cent. Code § 65-01-01 et seq. (Workers' Compensation)",
      "N.D. Cent. Code § 50-06-01 et seq. (Vocational Rehabilitation)",
      "N.D. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "North Dakota follows Daubert as adopted in Larocque v. Tilberg, 2000 ND 145. Courts apply reliability and relevance analysis for expert testimony. North Dakota Workforce Safety & Insurance requires vocational rehabilitation consultants in workplace injury cases.",
  },
  // Ohio
  {
    stateSlug: "ohio",
    vocationalRehabAgency: "Ohio Opportunities for Ohioans with Disabilities (OOD)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Ohio Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Ohio Rev. Code § 4123.01 et seq. (Workers' Compensation)",
      "Ohio Rev. Code § 3304.11 et seq. (Opportunities for Ohioans with Disabilities)",
      "Ohio R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Ohio follows a Daubert-influenced standard under Miller v. Bike Athletic Co., 80 Ohio St. 3d 607 (1998). Courts evaluate reliability, relevance, and methodology. Industrial Commission of Ohio hearings require vocational expert opinions for permanent total disability determinations.",
  },
  // Oklahoma
  {
    stateSlug: "oklahoma",
    vocationalRehabAgency: "Oklahoma Department of Rehabilitation Services (DRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Oklahoma Evidence Code § 2702.",
    relevantStatutes: [
      "85A O.S. § 1 et seq. (Workers' Compensation Code)",
      "74 O.S. § 900.1 et seq. (Rehabilitation Services)",
      "Okla. Stat. tit. 12, § 2702 (Testimony by Experts)",
    ],
    notableRules: "Oklahoma follows Daubert under Christian v. Gray, 65 P.3d 591 (Okla. 2003). Courts serve as reliability gatekeepers. Workers' Compensation Commission requires independent medical and vocational examinations; certified vocational evaluators follow Oklahoma Commission rules.",
  },
  // Oregon
  {
    stateSlug: "oregon",
    vocationalRehabAgency: "Oregon Vocational Rehabilitation Services (VRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Oregon Evidence Code ORS 40.410 (Rule 702).",
    relevantStatutes: [
      "ORS § 656.001 et seq. (Workers' Compensation)",
      "ORS § 344.510 et seq. (Vocational Rehabilitation)",
      "ORS § 40.410 (Expert Witness Testimony)",
    ],
    notableRules: "Oregon follows a Daubert-influenced approach under State v. Brown, 297 Or. 404 (1984) and subsequent cases. Courts evaluate reliability of expert methodology. Oregon Workers' Compensation Division requires vocational assistance for injured workers unable to return to prior work.",
  },
  // Pennsylvania
  {
    stateSlug: "pennsylvania",
    vocationalRehabAgency: "Pennsylvania Office of Vocational Rehabilitation (OVR)",
    licensingRequirements: "No mandatory state licensure for vocational expert witnesses. CRC credential widely used. Pennsylvania has no specific VE licensing statute. Expert qualification under Pennsylvania Rules of Evidence Rule 702.",
    relevantStatutes: [
      "77 P.S. § 1 et seq. (Workers' Compensation Act)",
      "62 P.S. § 3101 et seq. (Public Welfare – Vocational Rehabilitation)",
      "Pa. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Pennsylvania follows the Frye standard for novel scientific testimony under Grady v. Frito-Lay, Inc., 576 Pa. 546 (2003). General acceptance in the relevant scientific community is required for new scientific methods. Non-scientific vocational testimony uses standard competency and relevance analysis. Workers' Compensation Appeal Board considers vocational experts in earning capacity assessments.",
  },
  // Rhode Island
  {
    stateSlug: "rhode-island",
    vocationalRehabAgency: "Rhode Island Office of Rehabilitation Services (ORS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Rhode Island Rules of Evidence Rule 702.",
    relevantStatutes: [
      "R.I. Gen. Laws § 28-29-1 et seq. (Workers' Compensation)",
      "R.I. Gen. Laws § 40.1-8-1 et seq. (Rehabilitation Services)",
      "R.I. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Rhode Island follows Daubert under State v. Quattrocchi, 681 A.2d 879 (R.I. 1996). Courts examine reliability and relevance. Workers' Compensation Court of Rhode Island relies on vocational expert testimony for return-to-work determinations.",
  },
  // South Carolina
  {
    stateSlug: "south-carolina",
    vocationalRehabAgency: "South Carolina Vocational Rehabilitation Department (SCVRD)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under South Carolina Rules of Evidence Rule 702.",
    relevantStatutes: [
      "S.C. Code Ann. § 42-1-10 et seq. (Workers' Compensation)",
      "S.C. Code Ann. § 43-30-10 et seq. (Vocational Rehabilitation)",
      "S.C. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "South Carolina follows Daubert under State v. Council, 335 S.C. 1 (1999). Courts assess reliability and relevance of expert testimony. Workers' Compensation Commission hearings require vocational evidence for disability and earning capacity determinations.",
  },
  // South Dakota
  {
    stateSlug: "south-dakota",
    vocationalRehabAgency: "South Dakota Division of Rehabilitation Services (DRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under South Dakota Rules of Evidence Rule 702.",
    relevantStatutes: [
      "SDCL § 62-1-1 et seq. (Workers' Compensation)",
      "SDCL § 26-7B-1 et seq. (Rehabilitation Services)",
      "S.D. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "South Dakota follows a Daubert-influenced approach under State v. Hofer, 512 N.W.2d 482 (S.D. 1994). Courts assess reliability and relevance. Department of Labor and Regulation handles workers' compensation; vocational rehabilitation evidence required for total disability determinations.",
  },
  // Tennessee
  {
    stateSlug: "tennessee",
    vocationalRehabAgency: "Tennessee Vocational Rehabilitation (VR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification governed by Tennessee Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Tenn. Code Ann. § 50-6-101 et seq. (Workers' Compensation)",
      "Tenn. Code Ann. § 49-11-601 et seq. (Vocational Rehabilitation)",
      "Tenn. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Tennessee follows McDaniel v. CSX Transportation, Inc., 955 S.W.2d 257 (Tenn. 1997), which adopted a modified Daubert analysis. Courts consider reliability of methodology without strict general acceptance requirements. Court of Workers' Compensation Claims requires vocational expert opinions for vocational disability determinations under post-2014 Workers' Compensation Act.",
  },
  // Texas
  {
    stateSlug: "texas",
    vocationalRehabAgency: "Texas Workforce Commission, Vocational Rehabilitation Division (TWC-VR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Texas Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Tex. Lab. Code § 401.001 et seq. (Workers' Compensation)",
      "Tex. Hum. Res. Code § 117.001 et seq. (Vocational Rehabilitation Services)",
      "Tex. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Texas follows Daubert under E.I. du Pont de Nemours & Co. v. Robinson, 923 S.W.2d 549 (Tex. 1995). Courts apply a multi-factor reliability analysis. Texas Division of Workers' Compensation requires designated doctor examinations and vocational evaluations for disability determinations.",
  },
  // Utah
  {
    stateSlug: "utah",
    vocationalRehabAgency: "Utah State Office of Rehabilitation (USOR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Utah Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Utah Code § 34A-2-101 et seq. (Workers' Compensation)",
      "Utah Code § 35A-13-101 et seq. (Vocational Rehabilitation)",
      "Utah R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Utah follows Daubert under State v. Crosby, 927 P.2d 638 (Utah 1996). Courts assess reliability and helpfulness. Labor Commission Utah Division of Industrial Accidents relies on vocational experts for permanent impairment and loss of earning capacity determinations.",
  },
  // Vermont
  {
    stateSlug: "vermont",
    vocationalRehabAgency: "Vermont Division of Vocational Rehabilitation (VocRehab Vermont)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Vermont Rules of Evidence Rule 702.",
    relevantStatutes: [
      "21 V.S.A. § 601 et seq. (Workers' Compensation)",
      "33 V.S.A. § 3101 et seq. (Vocational Rehabilitation)",
      "Vt. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Vermont follows a Daubert-influenced standard. Under State v. Streich, 163 Vt. 331 (1995), Vermont courts examine reliability and relevance. Department of Labor handles workers' compensation; vocational rehabilitation experts provide opinions on job availability and earning capacity.",
  },
  // Virginia
  {
    stateSlug: "virginia",
    vocationalRehabAgency: "Virginia Department for Aging and Rehabilitative Services (DARS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification governed by Virginia Rules of Evidence Rule 2:702.",
    relevantStatutes: [
      "Va. Code Ann. § 65.2-100 et seq. (Workers' Compensation)",
      "Va. Code Ann. § 51.5-60 et seq. (Rehabilitation Services)",
      "Va. R. Evid. 2:702 (Testimony by Experts)",
    ],
    notableRules: "Virginia follows the Daubert standard under John v. Im, 263 Va. 315 (2002). Courts assess reliability and relevance for expert admissibility. Virginia Workers' Compensation Commission hearings require vocational expert opinions for total disability and earning capacity claims.",
  },
  // Washington
  {
    stateSlug: "washington",
    vocationalRehabAgency: "Washington Division of Vocational Rehabilitation (DVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Washington Rules of Evidence ER 702.",
    relevantStatutes: [
      "RCW § 51.04.010 et seq. (Industrial Insurance/Workers' Comp)",
      "RCW § 74.29.010 et seq. (Vocational Rehabilitation)",
      "Wash. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Washington follows the Frye standard for novel scientific evidence under State v. Cauthron, 120 Wn.2d 879 (1993). General acceptance in the relevant scientific community is required. Non-scientific vocational testimony uses a helpfulness and foundation analysis. Department of Labor & Industries Board of Industrial Insurance Appeals considers vocational evidence for permanent partial disability.",
  },
  // West Virginia
  {
    stateSlug: "west-virginia",
    vocationalRehabAgency: "West Virginia Division of Rehabilitation Services (DRS)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under West Virginia Rules of Evidence Rule 702.",
    relevantStatutes: [
      "W. Va. Code § 23-1-1 et seq. (Workers' Compensation)",
      "W. Va. Code § 18-10A-1 et seq. (Rehabilitation Services)",
      "W. Va. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "West Virginia follows Daubert under Wilt v. Buracker, 191 W.Va. 39 (1993). Courts assess reliability and relevance of expert testimony. Workers' Compensation Office of Judges and Board of Review rely on vocational expert opinions for permanent total disability determinations.",
  },
  // Wisconsin
  {
    stateSlug: "wisconsin",
    vocationalRehabAgency: "Wisconsin Division of Vocational Rehabilitation (DVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Wisconsin Statutes § 907.02.",
    relevantStatutes: [
      "Wis. Stat. § 102.01 et seq. (Workers' Compensation)",
      "Wis. Stat. § 47.02 et seq. (Vocational Rehabilitation)",
      "Wis. Stat. § 907.02 (Testimony by Experts)",
    ],
    notableRules: "Wisconsin follows Daubert as enacted in Wis. Stat. § 907.02(1) (amended 2011). Courts apply reliability and relevance gatekeeping. Labor and Industry Review Commission relies on vocational expert testimony for extent of permanent disability in workers' compensation cases.",
  },
  // Wyoming
  {
    stateSlug: "wyoming",
    vocationalRehabAgency: "Wyoming Division of Vocational Rehabilitation (WY DVR)",
    licensingRequirements: "No state licensure for vocational expert witnesses. CRC credential recognized. Expert qualification under Wyoming Rules of Evidence Rule 702.",
    relevantStatutes: [
      "Wyo. Stat. § 27-14-101 et seq. (Workers' Compensation)",
      "Wyo. Stat. § 21-20-101 et seq. (Vocational Rehabilitation)",
      "Wyo. R. Evid. 702 (Testimony by Experts)",
    ],
    notableRules: "Wyoming follows Daubert under Bunting v. Jamieson, 984 P.2d 467 (Wyo. 1999). Courts assess reliability and relevance for expert admissibility. Office of Administrative Hearings handles workers' compensation appeals; vocational rehabilitation evidence is key for permanent disability determinations.",
  },
];

export function getRegulationsByState(stateSlug: string): StateRegulation | undefined {
  return stateRegulations.find((r) => r.stateSlug === stateSlug);
}
