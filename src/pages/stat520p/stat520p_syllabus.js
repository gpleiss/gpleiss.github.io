import React from 'react';
import { Table } from 'reactstrap';
import { Link, SmallH2, SmallH3, Section, AnonFeedback } from '../../components/utils.js';


function formatAuthorName(authorName) {
  const names = authorName.trim().split(' ');
  const firstNames = names.slice(0, -1).map((firstName) => firstName[0] + '.');
  return firstNames.join('') + ' ' + names[names.length - 1].replace('~', ' ');
}


class Citation extends React.Component {
  render() {
    const _title = <Link href={this.props.link}>{ this.props.title }</Link>;

    const authors = this.props.authors.split(',').map((authorName) => formatAuthorName(authorName)).join(', ').trim();
    const title = this.props.book ? <em>{ _title }</em> : <span>"{ _title }"</span>;
    const venue = this.props.venue ? <span>In { this.props.venue }, </span> : <span></span>;

    return <span>
      { authors }. { title }. { venue }{ this.props.year }.
    </span>
  }
}


class Stat520PSyllabus extends React.Component {
  render() {
    const textbook = <Link inside href="#textbook">textbook</Link>;
    const canvas = <Link href="https://canvas.ubc.ca/courses/198960">Canvas</Link>;
    const contactMe = <Link inside href="#contact">contact me</Link>;

    return (
      <div className="col-12">
        <Section first>
          <p>
            This course takes place in the traditional, ancestral and unceded territory of the xʷməθkʷəy̓əm
            (<Link href="https://www.musqueam.bc.ca/">Musqueam</Link>).
            It is important to reflect upon this fact
            as we study, work, and grow on this land.
            (<Link href="https://indigenous.ubc.ca">https://indigenous.ubc.ca</Link>.)
          </p>
        </Section>

        <Section>
          <SmallH2>Course Overview</SmallH2>
          <p>
            <strong>Description</strong>.
            Bayesian optimization (BO) is a well-established probabilistic approach to <em>blackbox optimization</em>:
            the process of optimizing functions that (1) lack an explicit mathematical form and (2) are often expensive to evaluate.
            While its origins trace back to <Link href="https://www.semanticscholar.org/paper/A-versatile-stochastic-model-of-a-function-of-and-Kushner/c8b0970010ee5752d6307f2b008280e2bcac5e63">1962</Link>,
            BO gained popularity in 2012 when a <Link href="https://arxiv.org/abs/1206.2944">seminal paper</Link> noted its efficacy at hyperparameter tuning for machine learning models.
            Recently, an explosion of developments have made BO a promising approach for challenging design problems,
            ranging from <Link href="https://arxiv.org/abs/2001.01793">nuclear fusion control</Link> to <Link href="https://arxiv.org/abs/2201.11872">drug discovery</Link>.
          </p>

          <p>
            This graduate-level topics course aims to provide
            (1) a rigorous technical introduction to BO,
            (2) a survey of recent research developments in the field,
            and
            (3) the skills needed to utilize BO methods in practice.
            The first half of the course will be focused on
            technical foundations, basic algorithms, implementation, and theory
            (see <Link inside href="#part1-topics">below</Link> for topics).
            The second half of the course will explore special topics from recent literature,
            such as high-dimensional optimization, preference learning, latent-space optimization, and cost-aware optimization
            (see <Link inside href="#part2-topics">below</Link> for potential topics).
          </p>

          <p>
            <strong>Format</strong>.
            Two 80-minute classes per week (Tuesdays and Thursdays, about 2.7 contact hours per week),
            from Tues, Jan 5 to Thurs, Feb 11, 2027.
            The first half of the course consists of lectures;
            the second half is a flipped classroom with student-led paper presentations
            (see the <Link inside href="#course-outline">course outline</Link>).
            The class time and room are listed on <Link href="https://myworkday.ubc.ca/">Workday</Link>.
          </p>

          <p>
            <strong>Learning objectives</strong>.
            If we're successful, you will:
          </p>
          <ul>
            <li>understand the technical foundations underpinning BO,</li>
            <li>know the current limitations and challenges of using BO,</li>
            <li>feel confident using BO software,</li>
            <li>be able to apply BO to real-world problems, and</li>
            <li>(optional) be prepared to perform research in BO methodology.</li>
          </ul>

          <p>
            <strong>Prerequisites</strong>.
            If you are worried that you won't satisfy the following prerequisites, please speak to me after the first class:
          </p>
          <ul>
            <li>one upper-division course in statistics or machine learning (e.g. STAT 460 or CS 540),</li>
            <li>fluency with Bayes' theorem and Gaussian distributions, and</li>
            <li>experience with Python.</li>
          </ul>

          <p>
            <strong>Values</strong>.
            This course will be a safe and inclusive learning environment for all.
            If you are treated unfairly or disrespectfully&mdash;whether by another student or myself&mdash;please
            (1) { contactMe } directly (if you feel comfortable), (2) submit an <AnonFeedback />, or (3)
            work with the <Link href="https://ombudsoffice.ubc.ca/how-we-can-help/">UBC ombudsperson office</Link>.
            I also aim to accommodate neurodiversity, mental health, and access needs within the course.
            Please { contactMe } with special accommodation requests,
            or take advantage of <Link href="https://senate.ubc.ca/policies-resources-support-student-success/">UBC's student resources</Link>.
          </p>
        </Section>

        <Section>
          <SmallH2>Instructor: Geoff Pleiss</SmallH2>
          <p>
            <strong>Office hours</strong>. See { canvas } for details.
            I will also stick around after class for ~10 minutes.
          </p>
          <p>
            <strong id="contact">How to contact me</strong>.
            Send me a message through { canvas } or email.
            Please note that I will not respond on weekends or after 6PM on weekdays.
          </p>
        </Section>

        <Section>
          <SmallH2>Learning Activities</SmallH2>
          <p>You will learn through the following activities:</p>
          <ul>
            <li>
              <strong>Attending/participating in class</strong>.
              <p>
                Class is where we will cover most of the technical content in this course.
                We will also have lively discussions on cool applications, current limitations, etc.
              </p>
            </li>
            <li>
              <strong>Reading textbook chapters</strong> (first half of the course).
              <p>
                The textbook chapters will help to solidify the technical foundations that I will cover in lecture.
              </p>
            </li>
            <li>
              <strong>Reading current research papers</strong> (second half of the course).
              <p>
                The research papers will give you a flavor of the current limitations/possibilities of Bayesian optimization.
              </p>
            </li>
            <li id="diagnostic-pset">
              <strong>Completing a diagnostic problem set.</strong>
              <p>
                There will be a single problem set on Gaussian distributions that will be due <em>Tues, Jan 12</em> (Class 3).
                It will ensure that you are comfortable with the properties of Gaussian distributions,
                which will be at the center of all the technical content we will discuss throughout this course.
                If you have experience with Bayesian statistics, this problem set will (hopefully) be a nice review.
                If you struggle with this problem set, you may have difficulty with the rest of the material in this course.
              </p>
            </li>
            <li id="short-coding-exercise">
              <strong>Completing a short coding exercise.</strong>
              <p>
                You will have a short coding exercise to help get you familiar
                with <Link href="https://botorch.org">BoTorch</Link>,
                the predominant software library for Bayesian optimization research.
                The exercise will ensure that you can apply what you learn in class to real-world problems.
                It will be released on Thurs, Jan 7, and due at the start of class on Tues, Jan 19.
              </p>
            </li>
            <li id="theory-homework">
              <strong>Completing a light theory homework.</strong>
              <p>
                A short problem set
                to give you some hands-on experience with the analysis techniques used in Bayesian optimization theory.
                It will be due at the start of class on Tues, Jan 26.
              </p>
            </li>
            <li>
              <strong>Completing a final assessment,</strong> which will take one of two flavors:
            </li>
          </ul>

          <div id="final-assessment">
            <SmallH3 id="research-project">Final Assessment Option 1: Research Project</SmallH3>
            <p>
              This option is best for students who (1) want to apply Bayesian optimization to a research project/application area,
              or (2) are interested in Bayesian optimization methodology/theory research.
              Expect about 3-4 weeks to start and complete a project.
              You may work alone or in pairs, and you should contact me before selecting a topic.
            </p>
            <p>
              <strong>Double dipping is encouraged!</strong> (If
              Bayesian optimization fits into your existing research or another class project,
              then please use that research/course project as your final for this course!)
              The deliverables for this option are:
            </p>
            <Table striped hover>
              <thead>
                <tr>
                  <th>Deliverable</th>
                  <th>Weight (of the final assessment)</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Project proposal.</td>
                  <td>20%</td>
                  <td>Thurs, Jan 21 2027.</td>
                </tr>
                <tr>
                  <td>20-minute final presentation, followed by 20 minutes of questions.</td>
                  <td>70%</td>
                  <td>After the last class (Thurs, Feb 11 2027). Exact date TBD.</td>
                </tr>
                <tr>
                  <td>Code repository and/or written proofs.</td>
                  <td>10%</td>
                  <td>After the last class (Thurs, Feb 11 2027). Exact date TBD.</td>
                </tr>
              </tbody>
            </Table>
            <p>
              Note that there is no final report due.
              However, if your project is theoretical in nature, you should expect to turn in a document with your primary theorems/proofs.
              More information to follow!
            </p>

            <SmallH3 id="topics-presentation">Final Assessment Option 2: Topics Paper Presentation and Reviews</SmallH3>
            <p>
              For students who don't want to complete a research project, or who simply want to learn as much about BO as possible,
              you instead have the option of a final assessment geared more towards learning about current research topics.
            </p>
            <p>
              In the second half of the course, each class will focus on 1-2 current BO papers.
              1-2 students (who choose this final assessment option) will lead the class, giving a 30-60 minute presentation on the selected papers.
              All other students (except those doing final projects) will be responsible for writing a review/reflection on one of the papers
              before the start of each class.
              You may skip one class's review, in addition to the class that you present.
            </p>
            <Table striped hover id="topics-presentation-deliverables">
              <thead>
                <tr>
                  <th>Deliverable</th>
                  <th>Weight (of the final assessment)</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>One 30-60 minute presentation on 1-2 current BO papers.</td>
                  <td>70%</td>
                  <td>One class between Thurs, Jan 28 and Thurs, Feb 11.</td>
                </tr>
                <tr>
                  <td>3 reflections/reviews on current BO papers.</td>
                  <td>30% (10% each)</td>
                  <td>
                    Before the start of the special-topics classes (Jan 28 to Feb 11) that you aren't presenting.
                    You may skip one of them.
                  </td>
                </tr>
              </tbody>
            </Table>
          </div>
        </Section>


        <Section id="course-outline">
          <SmallH2>Course Outline</SmallH2>

          <SmallH3>Part 1: Introduction to Bayesian Optimization (7 classes)</SmallH3>
          <p>
            <strong>Dates</strong>. 5 Jan 2027 &mdash; 26 Jan 2027.
          </p>
          <p>
            <strong>Class format</strong>.
            I will give lectures on foundational material.
            There will be assigned readings from the { textbook }, which should
            ideally be completed before each class.  I trust that you will complete the
            readings on whatever timeline supports your schedule and learning style.  Please note that
            if you fall behind in the readings you may have trouble engaging with the research papers covered
            in the second half of the course.
          </p>
          <p>
            <strong>Assignments</strong>.
            Beyond readings, there will also be (1) the <Link inside href="#diagnostic-pset">diagnostic problem set</Link>,
            (2) a <Link inside href="#short-coding-exercise">short coding exercise</Link>, and
            (3) a <Link inside href="#theory-homework">light theory homework</Link>.
            Additionally, those of you choosing the <Link inside href="#research-project">research project option</Link> for
            final assessment will submit your project proposal.
          </p>

          <p id="part1-topics">
            <strong>Topics</strong> will include:
          </p>
          <ol>
            <li>Introduction to blackbox/Bayesian optimization, Bayesian surrogate models and the BO loop (1 class)</li>
            <li>Bayesian decision theory (1 class)</li>
            <li>Acquisition functions (1 class)</li>
            <li>Gaussian processes as surrogate models (2 classes)</li>
            <li>Computational considerations (1 class)</li>
            <li>Introduction to Bayesian optimization theory (1 class)</li>
          </ol>

          <SmallH3>Part 2: Current Topics in Bayesian Optimization Research (5 classes)</SmallH3>
          <p>
            <strong>Dates</strong>. 28 Jan 2027 &mdash; 11 Feb 2027.
          </p>

          <p>
            <strong>Class format</strong>.
            For the second half of the course, the classroom will be flipped.
            We will be discussing 1-2 current research papers each class.
            Each student (who isn't choosing the <Link inside href="#research-project">research project option</Link> for their final assessment)
            will be responsible for leading at least one of the topics classes.
            The class will consist of 30-minute presentations on one of the papers,
            followed by 15-minute discussions.
            (See <Link inside href="#topics-presentation">above</Link> for more details.)
          </p>
          <p>
            <small>
              (Details and scheduling for this portion of the class will be ironed out after everyone chooses their final assessment preference.)
            </small>
          </p>
          <p>
            <strong>Assignments</strong>.
            For the students who aren't leading a particular class, you will be responsible for reading the papers before the class starts.
            Furthermore, you will also have to <Link inside href="#topics-presentation-deliverables">
              write a conference/journal-style review
            </Link> of one of the papers presented each class
            (except the class that you present, and one other class of your choice).
            (Students who choose the research project option will be exempt from writing reviews.)
          </p>
          <p id="part2-topics">
            <strong>Topics</strong> will include:
          </p>
          <ul>
            <li>High-dimensional optimization</li>
            <li>Extensions of Bayesian optimization: preference learning, latent-space optimization, multi-objective optimization,
              function networks, cost-aware optimization, constrained optimization, and generalizations of Bayesian optimization</li>
            <li>Computational and theoretical aspects of Bayesian optimization</li>
          </ul>
          <p>
            See the <Link inside href="papers.html">special topics papers</Link> for specific paper recommendations.
          </p>

        </Section>

        <Section id="assessment">
          <SmallH2>Assessment</SmallH2>
          <Table striped hover>
            <thead>
              <tr>
                <th>Category</th>
                <th>Contribution</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Class participation</td>
                <td>10%</td>
                <td>
                  3% attendance,
                  3% participation during lectures, and
                  4% participation during the special-topics classes.
                </td>
              </tr>
              <tr>
                <td>
                  <Link inside href="#diagnostic-pset">
                    Diagnostic problem set
                  </Link>
                </td>
                <td>10%</td>
                <td>See description above.</td>
              </tr>
              <tr>
                <td>
                  <Link inside href="#short-coding-exercise">
                    Short coding exercise
                  </Link>
                </td>
                <td>10%</td>
                <td>See description above.</td>
              </tr>
              <tr>
                <td>
                  <Link inside href="#theory-homework">
                    Theory homework
                  </Link>
                </td>
                <td>10%</td>
                <td>See description above.</td>
              </tr>
              <tr>
                <td>
                  <Link inside href="#final-assessment">
                    Final assessment
                  </Link>
                </td>
                <td>60%</td>
                <td>
                  See description above,
                  including the weights of each option's deliverables.
                </td>
              </tr>
            </tbody>
          </Table>

          <p>
            Rubrics will be released on Canvas before each assignment is due.
          </p>

          <SmallH3 id="concessions">Concessions</SmallH3>
          <p>
            Please { contactMe } as soon as possible if you will have trouble completing an assignment on time and/or participating in class.
            I understand the effects of life events, health circumstances (mental or physical), and scheduling,
            and I will work with you to best structure your learning/assessment.
            Please also refer to <Link href="https://vancouver.calendar.ubc.ca/campus-wide-policies-and-regulations/academic-concession">
              UBC's policies on academic concession
            </Link>.
          </p>

          <SmallH3 id="late-policy">Late Submissions, Regrading, and Missed Presentations</SmallH3>
          <p>
            Except with a valid <Link inside href="#concessions">academic concession</Link>,
            late submissions will not be accepted, assignments will not be regraded,
            and missed presentations will not be rescheduled.
            (This course operates on a tight timeline, and the assignments provide necessary prerequisite information for lectures that follow their due dates.)
            Please submit whatever you have on time; grading will be generous!
          </p>
        </Section>

        <Section>
          <SmallH2>Resources</SmallH2>

          <p>
            <strong>Cost of required materials</strong>: none.
            The textbook PDF is free, all of the software we use is free and open source,
            and the coding exercise runs on your laptop or the free tier of <Link href="https://colab.research.google.com">Google Colab</Link>.
          </p>

          <SmallH3 id="textbook">Primary Textbook</SmallH3>
          <p>
            We will be following the textbook <Link href="https://bayesoptbook.com#download">Bayesian Optimization</Link> written
            by <Link href="https://www.cse.wustl.edu/~garnett/">Roman Garnett</Link>. It
            is available as a free PDF online, or (for those of you who are old-school) available
            as a hardcover book from <Link href="https://www.amazon.ca/Bayesian-Optimization-Roman-Garnett/dp/110842578X">Amazon</Link>.
          </p>

          <SmallH3 id="canvas">Canvas</SmallH3>
          <p id="course-canvas">
            We will use { canvas } for
            1) announcements
            and 2) uploading assignments.
          </p>

          <SmallH3>Lecture Notes and Demonstrations</SmallH3>
          <p>
            Lecture notes for Part 1 of the course are linked from the <Link inside href="./">schedule</Link>.
            I will also occasionally present small toy demonstrations during class,
            which will be made available on <Link href="https://github.com/gpleiss/gp_bo_demos/">this GitHub repository</Link>.
          </p>

          <SmallH3 id="references">Optional References</SmallH3>
          <ul>
            <li>
              <Citation
                authors="C. E. Rasmussen, C. Williams"
                link="https://gaussianprocess.org/gpml/chapters/"
                title="Gaussian processes for machine learning"
                venue="MIT Press"
                year="2006"
                book
              />
            </li>
            <li>
              <Citation
                authors="A. Gelman, J. Carlin, H. Stern, D. Dunson, A. Vehtari, D. Rubin"
                link="http://www.stat.columbia.edu/~gelman/book/BDA3.pdf"
                title="Bayesian data analysis, 3rd edition"
                venue="CRC Press"
                year="2013"
                book
              />
            </li>
            <li>
              Helpful review papers, including:
              <ul>
                <li>
                  <Citation
                    authors="P. I. Frazier"
                    link="https://arxiv.org/pdf/1807.02811.pdf"
                    title="A Tutorial on Bayesian Optimization"
                    year={ 2018 }
                  />
                </li>
                <li>
                  <Citation
                    authors="J. Snoek, H. Larochelle, R. P. Adams"
                    link="https://arxiv.org/pdf/1206.2944.pdf"
                    title="Practical Bayesian optimization of machine learning algorithms"
                    venue="NeurIPS"
                    year={ 2012 }
                  />
                </li>
                <li>
                  <Citation
                    authors="B. Shahriari, K. Swersky, Z. Wang, R. P. Adams, N. De~Freitas"
                    link="https://www.cs.ox.ac.uk/people/nando.defreitas/publications/BayesOptLoop.pdf"
                    title="Taking the human out of the loop: A review of Bayesian optimization"
                    year={ 2015 }
                  />
                </li>
                <li>
                  <Citation
                    authors="I. Dewancker, M. McCourt, S. Clark"
                    link="https://static.sigopt.com/b/20a144d208ef255d3b981ce419667ec25d8412e2/static/pdf/SigOpt_Bayesian_Optimization_Primer.pdf"
                    title="Bayesian optimization primer"
                    year={ 2015 }
                  />
                </li>
              </ul>
            </li>
            <li>
              <Link href="https://ax.dev">Ax</Link> and <Link href="https://botorch.org">BoTorch</Link> software libraries.
            </li>
          </ul>
        </Section>
        <Section id="academic-integrity">
          <SmallH2>Academic Integrity and Generative AI</SmallH2>
          <p>
            All work that you submit must be your own (or your project partner's).
            While you may collaborate on all assignments,
            you must acknowledge any ideas, text, or code that you draw from others,
            including papers, websites, classmates, and AI tools
            (see the <Link inside href="#generative-ai">generative AI policy</Link>).
            Suspected academic misconduct will be handled according to
            UBC's <Link href="https://vancouver.calendar.ubc.ca/campus-wide-policies-and-regulations/student-conduct-and-discipline/discipline-academic-misconduct">
              regulations on academic misconduct
            </Link>.
          </p>

          <SmallH3 id="generative-ai">Generative AI</SmallH3>
          <ul>
            <li>
              <strong>Each assignment has its own rules</strong>, stated in its instructions.
              They take precedence over the general rules below.
            </li>
            <li>
              <strong>Use AI as a smart reference, not as a substitute for your own work.</strong>{" "}
              Asking an AI tool to explain a concept, help debug an error, or point you to the right part of
              the BoTorch documentation is fine.
              Using it to answer assignment questions or to write large blocks of code is not.
            </li>
            <li>
              <strong>Acknowledge your use of AI.</strong>{" "}
              If an AI tool shaped something you submit, say how.
            </li>
            <li>
              <strong>There is nothing to gain from relying on it.</strong>{" "}
              I have kept the assessments light and structured to build fluency in the material,
              and grading is generous and predominantly effort-based.
              Handing your work to an AI tool won't improve your grade; it will only cheat you out of your own learning.
            </li>
            <li>
              <strong>The final assessment will show what you have learned.</strong>{" "}
              It is largely based on oral presentations and in-class discussion,
              so I will be able to tell whether you have really learned the material or relied on generative AI.
            </li>
          </ul>
          <p>
            In the spirit of transparency that I am asking for, let me disclose my own AI usage:
            the course materials were largely developed in 2023 without the help of AI.
            In preparing for this edition of the course, I used AI tools to convert my 2023 handwritten lecture notes into online notes
            (including reorganizing them for this year's lecture order and redrawing the figures),
            to update the demos and coding exercise to the new BoTorch API (and to help design its new parts),
            to draft edits to this website,
            and to check for typos, inconsistencies, etc.
            I have reviewed and edited everything, and any errors are my own.
          </p>
        </Section>

        <Section>
          <SmallH2>Policies and Values</SmallH2>
          <p>
            UBC provides resources to support student learning and to maintain
            healthy lifestyles but recognizes that sometimes crises arise and
            so there are additional resources to access including those for
            survivors of sexual violence. UBC values respect for the person and
            ideas of all members of the academic community. Harassment and
            discrimination are not tolerated nor is suppression of academic
            freedom. UBC provides appropriate accommodation for students with
            disabilities and for religious, spiritual and cultural observances.
            UBC values academic honesty and students are expected to
            acknowledge the ideas generated by others and to uphold the highest
            academic standards in all of their actions. Details of the policies
            and how to access support are available <Link href="https://senate.ubc.ca/policies-resources-support-student-success">here</Link>.
          </p>
        </Section>
      </div>
    );
  }
}

export default Stat520PSyllabus;
