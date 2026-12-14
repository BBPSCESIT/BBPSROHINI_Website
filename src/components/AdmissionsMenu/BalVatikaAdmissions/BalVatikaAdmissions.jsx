import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import parse from "html-react-parser";
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import assessmentPolicyBanner from "../../../assets/images/assessmentPolicyBanner.webp";
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import "./BalVatikaAdmissions.css";

const BalVatikaAdmissions = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const res = await getAllData("admissions");
        if (res?.data?.length > 0) {
          setPageData(res.data[0]);
        }
      } catch (error) {
        console.error("Admissions API Error:", error);
      }
    };
    fetchPageData();
  }, []);

  return (
    <>
      <InnerPageBanner
        pageBannerImg={
          pageData?.field_upload_banner_image_admiss
            ? `${constants.Image_BASE_URL}${pageData.field_upload_banner_image_admiss}`
            : assessmentPolicyBanner
        }
        pageTitle={pageData?.title ? parse(pageData.title) : "Admissions"}
      />
      <div className="bv-admissions-page">
      <Helmet>
        <title>Pre-School / Bal Vatika-1 Admission 2027-28 | BBPS Rohini</title>
      </Helmet>

      <div className="container">
        <header className="hero">
          <span className="badge">Admissions Open · 2027-28</span>
          <h1>Balvatika-I Admission 2027-28</h1>
          <p>
            At Bal Bharati Public School, Rohini, admissions are conducted through a
            transparent, fair, and well-defined process guided by the Directorate of
            Education (DoE), Government of NCT of Delhi.
          </p>
         
        </header>

        {/* <div className="facts">
          <div className="fact">
            <b>240</b>
            <span>Total seats</span>
          </div>
          <div className="fact">
            <b>1–28 Dec</b>
            <span>Online registration 2026</span>
          </div>
          <div className="fact">
            <b>01.04.2023 – 31.03.2024</b>
            <span>Date of birth range</span>
          </div>
        </div> */}

        <div  className="prospectus ">
          <span>SCHOOL PROSPECTUS</span>
          <a href="https://apibbpsrohini.balbharati.org/sites/default/files/2026-12/Prospectus%202027-28%20BBPSRH%20%281%29_0.pdf">Click here to view the Prospectus</a>
        </div>

        <div className="layout">
          <main>
            <section className="card">
              <h2>Admission Criteria</h2>
              <p className="sub-title">
                For Balvatika-I Registration – 2027-28
              </p>
              <p className="lead">
                Points will be allocated to the applicants based on the following
                criteria:
              </p>
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Criteria</th>
                    <th className="n">Points</th>
                    <th className="n">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>
                      <b>Neighbourhood distance</b>
                    </td>
                    <td></td>
                    <td className="n">50</td>
                  </tr>
                  <tr className="sub">
                    <td>a</td>
                    <td>0 to 3 km</td>
                    <td className="n">50</td>
                    <td></td>
                  </tr>
                  <tr className="sub">
                    <td>b</td>
                    <td>Above 3 up to 5 km</td>
                    <td className="n">30</td>
                    <td></td>
                  </tr>
                  <tr className="sub">
                    <td>c</td>
                    <td>Above 5 up to 7 km</td>
                    <td className="n">10</td>
                    <td></td>
                  </tr>
                  <tr className="sub">
                    <td>d</td>
                    <td>Above 7 km</td>
                    <td className="n">0</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Existing parent (case of sibling)</td>
                    <td className="n">25</td>
                    <td className="n">25</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Firstborn child</td>
                    <td className="n">10</td>
                    <td className="n">10</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>Alumni (of BBPS RH only)</td>
                    <td className="n">15</td>
                    <td className="n">15</td>
                  </tr>
                  <tr className="total">
                    <th colSpan="3">Total points</th>
                    <th className="n">100</th>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="card">
              <h2>Allotment of Seats</h2>
              <p className="lead">
                <b>Total No of Seats: 230</b>
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Seats (of 230)</th>
                    <th className="n">Share</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>A</td>
                    <td>E.W.S / DG</td>
                    <td className="n">25%</td>
                  </tr>
                  <tr>
                    <td>B</td>
                    <td>Staff wards</td>
                    <td className="n">5%</td>
                  </tr>
                  <tr>
                    <td>C</td>
                    <td>Management discretion</td>
                    <td className="n">20%</td>
                  </tr>
                  <tr>
                    <td>D</td>
                    <td>General Seats</td>
                    <td className="n">50%</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li>
                  Except for EWS, Staff Wards &amp; Management Discretion seats,
                  balance seats shall be allotted equitably between boys &amp; girls.
                </li>
                <li>
                  The remaining seats of category B, if any, will become open seats.
                </li>
              </ul>
            </section>

            <section className="card">
              <h2>Admission Schedule</h2>
              <p className="lead">
                Reference Directorate of Education Circular No.
                F.DE.15(172)/PSB/2016/6429-6439 dated 20/11/2026.
              </p>
              <p className="lead">
                <b>
                  <u>Age Criteria:</u>
                </b>{" "}
                Children born between <b>01.04.2023</b> and <b>31.03.2024</b> will
                be eligible for admission to Pre-School.
              </p>
              <ul className="timeline">
                <li>
                  <a href="https://bbpsconnect.org/admission/#/selectsession?school=4">Online Registration</a>
                  <b>01 Dec – 28 Dec 2026</b>
                </li>
                <li>
                  <span>List of all registered candidates (on school website)</span>
                  <b>04 Jan 2027 (Monday)</b>
                </li>
                <li>
                  <span>
                    Resolution of queries (through written request/email:{" "}
                    <a
                      href="mailto:admission.ps@rh.balbharati.org"
                      style={{ color: "#067a78", fontWeight: 600 }}
                    >
                      admission.ps@rh.balbharati.org
                    </a>
                    )
                  </span>
                  <b>05 – 11 Jan 2027 (09:00 am – 10:30 am)</b>
                </li>
                <li>
                  <span>List of candidates eligible for draw (if required)</span>
                  <b>12 Jan 2027 (Tuesday) at 3:00 pm</b>
                </li>
                <li>
                  <span>Draw of lots for general category (if required)</span>
                  <b>16 Jan 2027 (Saturday) at 09:30 pm</b>
                </li>
                <li>
                  <span>1st List &amp; Waiting List</span>
                  <b>20 Jan 2027 (Wednesday) at 3:00 pm</b>
                </li>
                <li>
                  <span>Resolution of queries (if any)</span>
                  <b>21 – 28 Jan 2027</b>
                </li>
                <li>
                  <span>2nd List (if any)</span>
                  <b>05 Feb 2027 (Friday)</b>
                </li>
                <li>
                  <span>Submission of fees</span>
                  <b>22 – 29 Jan 2027</b>
                </li>
                <li>
                  <span>Submission of Fees (2nd List)</span>
                  <b>Will be informed along with the list</b>
                </li>
                <li>
                  <span>Subsequent list (if any)</span>
                  <b>22 Feb 2027 (Monday)</b>
                </li>
                <li>
                  <span>Closure of admission process</span>
                  <b>12 Mar 2027</b>
                </li>
              </ul>
            </section>

            <section className="card">
              <h2>Important Instructions</h2>
              <p className="sub-title">
                For filling the online application form for Pre-School / Bal
                Vatika-1 Admission 2027-28
              </p>
              <ol className="inst">
                <li>
                  Age Criteria: Born between 1 April 2023 and 31 March 2024 (both
                  days inclusive).
                </li>
                <li>
                  The form should be submitted by paying online registration fee of
                  Rs. 25/- (non-refundable) only.
                </li>
                <li>
                  Kindly ensure that the relevant Category is selected:
                  <ol type="i">
                    <li>
                      <b>Sibling Category</b> – In case sibling is studying in BBPS,
                      Rohini.
                    </li>
                    <li>
                      <b>Staff Category</b> – In case parent is a regular staff member
                      of BBPS, Rohini.
                    </li>
                    <li>
                      <b>Alumni Category</b> – In case parent is Ex-student of BBPS,
                      Rohini.
                    </li>
                    <li>
                      <b>Sibling &amp; Alumni Category</b> – In case applicant belongs
                      to Sibling as well as Alumni category of BBPS, Rohini.
                    </li>
                    <li>
                      <b>General Category</b> – In case applicant doesn&apos;t belong
                      to any of the above categories.
                    </li>
                  </ol>
                </li>
                <li>
                  For neighbourhood criteria, distance will be calculated from Bal
                  Bharati Public School, Sector - 14, Rohini.
                </li>
                <li>
                  For applying under Alumni Category:
                  <ol type="i">
                    <li>
                      Registration with the Alumni Association is mandatory. For
                      further information, kindly contact{" "}
                      <a
                        href="mailto:bbpsrh.alumni@gmail.com"
                        style={{ color: "#067a78", fontWeight: 600 }}
                      >
                        bbpsrh.alumni@gmail.com
                      </a>
                      .
                    </li>
                    <li>
                      Points can be claimed under this category if the parent of the
                      applicant must have passed Class X/XII from Bal Bharati Public
                      School, Rohini with a minimum of 5 years stay in the school. For
                      proof, please submit Class X/XII CBSE Mark Sheet/Certificate at
                      the time of verification of documents.
                    </li>
                  </ol>
                </li>
                <li>Star (*) in the registration form denotes mandatory fields.</li>
                <li>
                  Please retain the Transaction ID, Application number and the
                  printout of the Application Form for any further correspondence.
                </li>
                <li>
                  No document or hard copy of the form is required to be submitted in
                  the school after filling the online registration form.
                </li>
                <li>Last Date of Online Registration: 28 December 2026.</li>
                <li>
                  A confirmation of your submission will be sent on
                  Father&apos;s/Registered mobile number.
                </li>
                <li>
                  The Balvatika-I &amp; Balvatika-II classes will be held on the
                  school campus running at Sector - 25, Rohini for the session
                  2027-2029.
                </li>
                <li>
                  No editing is possible in the form after online submission. In case
                  of any error in the submitted form, follow the steps as given below:
                  <ol type="i">
                    <li>Take out the printout of the Application Form.</li>
                    <li>
                      Mark the desired correction with red ink pen on the printout of
                      the Application Form.
                    </li>
                    <li>
                      Submit the printout with correction required along with an
                      application at the school Gate No. 1.
                    </li>
                  </ol>
                </li>
                <li>
                  No change in the name of child or spellings and also in the name of
                  parents will be entertained after online registration. So, please
                  ensure correct names/spellings in the Application Form.
                </li>
                <li>
                  Do not fill more than one form, else the child&apos;s candidature
                  will get cancelled.
                </li>
                <li>
                  All communication will be made through the Father&apos;s/Registered
                  mobile no. &amp; email ID.
                </li>
                <li>
                  Uploading child&apos;s photograph is mandatory. Photograph size
                  should be below 500KB. Only JPG photo is allowed. Use the latest
                  photograph only.
                </li>
                <li>
                  If the Address/Distance/DOB or any other information supplied by the
                  applicant is found to be incorrect at any point, the registration of
                  the applicant shall be cancelled with immediate effect.
                </li>
                <li>
                  All applicants falling under the criteria of age relaxation bracket
                  up to 30 days for the minimum &amp; upper age limit are requested to
                  submit an application along with photocopy of DOB certificate of the
                  child at the school Gate No. 1.
                </li>
                <li>
                  You may email at{" "}
                  <a
                    href="mailto:admission.ps@rh.balbharati.org"
                    style={{ color: "#067a78", fontWeight: 600 }}
                  >
                    admission.ps@rh.balbharati.org
                  </a>{" "}
                  for any admission-related query or assistance.
                </li>
                <li>
                  School Transport is a facility extended on available selected routes
                  only.
                </li>
              </ol>

              <h3 style={{ marginTop: "20px", marginBottom: "10px" }}>
                Documents Required at the Time of Verification
              </h3>
              <p className="sub-title">
                At the time of verification (if selected), please bring the following
                documents for submission:
              </p>
              <ol className="inst">
                <li>
                  Coloured printout of the online Application Form / Registration
                  Form.
                </li>
                <li>
                  Self-attested Photocopy of Birth Certificate of the Child issued by
                  Municipal Authority. Date of birth certificate of the child must
                  have the name of the child and the parents as submitted in the
                  registration form.
                </li>
                <li>
                  Self-attested Photocopy of Aadhaar Card of Child, Father &amp; Mother
                  (Mandatory). The Aadhaar Card/UID card of parents and the child
                  should be at the same address.
                </li>
                <li>
                  Residence Proof must contain the same address of both the parents:
                  Self-attested Photocopy of Parent(s) Voters Identity Card / Passport
                  / Electricity Bill / House Tax Receipt etc. (Submission of any two
                  documents is mandatory).
                </li>
                <li>
                  Recent Coloured Passport size Photograph of the Child, Father &amp;
                  Mother.
                </li>
                <li>
                  Proof to validate Sibling Applications i.e. photocopy of latest fee
                  slip/identity card of real brother/sister studying in BBPS, Rohini.
                </li>
                <li>
                  For admission under Alumni Category:
                  <ol type="i">
                    <li>
                      The parent/parents of the applicant should be a registered
                      student of BBPS, Rohini Alumni Association.
                    </li>
                    <li>
                      Points can be claimed under this category if the parent of the
                      applicant has passed Class X/XII from Bal Bharati Public School,
                      Rohini with a minimum of 5 years stay in the school. For proof,
                      please submit Class X/XII CBSE Mark Sheet/Certificate at the
                      time of verification of documents.
                    </li>
                  </ol>
                </li>
              </ol>
              <div className="note">
                <b>Important Note:</b> Please bring all certificates in Original also
                at the time of verification. At the time of physical verification of
                documents, if any document is found missing / incorrect / fake, the
                admission stands cancelled.
              </div>
              <div className="apply">
                <p className="lead" style={{ marginBottom: "8px" }}>
                  Online Link for PS / BV-1 Admission (2027-28)
                </p>
                <a className="btn" href="https://bbpsconnect.org/admission/#/selectsession?school=4">
                  Click here to apply
                </a>
              </div>
            </section>

            <div className="quote">
              “Bal Bharati: Where Every Step Is a Leap Towards Excellence.”
            </div>
            <div className="notice">
              <b>Notice:</b> Admissions are subject to eligibility criteria,
              availability of seats, and applicable guidelines issued by the
              Directorate of Education and other competent authorities from time to
              time.
            </div>
          </main>
        </div>
      </div>
    </div>
    </>
  );
};

export default BalVatikaAdmissions;
