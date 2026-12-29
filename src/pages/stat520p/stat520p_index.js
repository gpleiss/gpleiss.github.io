import React from 'react';
import { Table } from 'reactstrap';
import { Link, SmallH2, Section } from '../../components/utils.js';


// Static files in public/teaching/stat520p/, built and copied by publish_notes.py in the course repo.
// react-snapshot must not crawl the lecture notes (see "exclude" in package.json).
const notesUrl = "/teaching/stat520p/notes/";
export const mvnCheatSheetUrl = "/teaching/stat520p/handouts/mvn_cheat_sheet.pdf";
const psetsUrl = "/teaching/stat520p/psets/";
const demosUrl = "https://github.com/gpleiss/gp_bo_demos/blob/main/";


class NotesButton extends React.Component {
  render() {
    return (
      <Link className="btn btn-pdf btn-sm mr-1 mb-1" role="button" href={ notesUrl + this.props.lecture + ".html" }>
        Lecture Notes
      </Link>
    );
  }
}


class ResourceButton extends React.Component {
  render() {
    return (
      <Link className="btn btn-info btn-sm mr-1 mb-1" role="button" href={ this.props.href }>
        { this.props.children }
      </Link>
    );
  }
}


class Stat520PIndex extends React.Component {
  render() {
    const textbook = <Link href="https://bayesoptbook.com#download">Textbook</Link>;
    const specialTopicsReading = "Assigned paper(s)";
    const paperReview = <Link inside href="syllabus.html#topics-presentation">Paper review</Link>;

    return (
      <div className="col-12">
        <Section id="schedule" first>
          <SmallH2>
            Schedule
          </SmallH2>
          <p>
            Subject to change; check Canvas for announcements!
          </p>
          <Table striped hover>
            <thead>
              <tr>
                <th>Class/Date</th>
                <th>Class Topic</th>
                <th>Reading Due</th>
                <th>Resources</th>
                <th>Assignment Due</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan="5" className="text-center"><em>Part 1: Introduction to Bayesian Optimization</em></td>
              </tr>

              <tr>
                <td>Class 1 (Tues, Jan 5)</td>
                <td>Bayesian surrogate models and the BO loop</td>
                <td>{ textbook } Ch. 1</td>
                <td>
                  <NotesButton lecture="lecture_01_surrogates_and_bo_loop" />
                  <ResourceButton href={ demosUrl + "discrete_greedy_vs_ucb_demo.ipynb" }>Demo: greedy vs. UCB</ResourceButton>
                  <ResourceButton href={ demosUrl + "gp_demo.ipynb" }>Demo: GPs</ResourceButton>
                  <ResourceButton href={ demosUrl + "1d_bo_ucb_demo.ipynb" }>Demo: UCB</ResourceButton>
                </td>
                <td></td>
              </tr>

              <tr>
                <td>Class 2 (Thurs, Jan 7)</td>
                <td>Bayesian decision theory</td>
                <td>{ textbook } Ch. 5</td>
                <td>
                  <NotesButton lecture="lecture_02_bayesian_decision_theory" />
                </td>
                <td></td>
              </tr>

              <tr>
                <td>Class 3 (Tues, Jan 12)</td>
                <td>Acquisition functions</td>
                <td>{ textbook } Ch. 6-7</td>
                <td>
                  <NotesButton lecture="lecture_03_acquisition_functions" />
                  <ResourceButton href={ demosUrl + "1d_bo_ei_kg_demo.ipynb" }>Demo: EI and KG</ResourceButton>
                  <ResourceButton href={ demosUrl + "1d_bo_ts_demo.ipynb" }>Demo: Thompson sampling</ResourceButton>
                </td>
                <td>
                  <Link href={ psetsUrl + "stat520p_pset01.pdf" }>Diagnostic problem set</Link>{ " " }
                  (
                    <Link href={ psetsUrl + "stat520p_pset01.tex" }>TeX template</Link> and{ " " }
                    <Link href={ psetsUrl + "math_commands.tex" }>math_commands.tex</Link> macros file)
                </td>
              </tr>

              <tr>
                <td>Class 4 (Thurs, Jan 14)</td>
                <td>Gaussian processes</td>
                <td>{ textbook } Ch. 2</td>
                <td>
                  <NotesButton lecture="lecture_04_gaussian_processes" />
                  <ResourceButton href={ mvnCheatSheetUrl }>Cheat sheet on multivariate Gaussians</ResourceButton>
                  <ResourceButton href={ demosUrl + "gp_demo.ipynb" }>Demo: GPs</ResourceButton>
                </td>
                <td></td>
              </tr>

              <tr>
                <td>Class 5 (Tues, Jan 19)</td>
                <td>Kernels and model selection</td>
                <td>{ textbook } Ch. 3, 4.3</td>
                <td>
                  <NotesButton lecture="lecture_05_kernels" />
                  <ResourceButton href={ demosUrl + "kernel_demo.ipynb" }>Demo: kernels</ResourceButton>
                  <ResourceButton href={ demosUrl + "gp_model_selection.ipynb" }>Demo: model selection</ResourceButton>
                  <ResourceButton href="https://www.cs.toronto.edu/~duvenaud/cookbook/">
                    David Duvenaud's kernel cookbook
                  </ResourceButton>
                </td>
                <td>
                  <Link inside href="syllabus.html#short-coding-exercise">Short coding exercise</Link>
                </td>
              </tr>

              <tr>
                <td>Class 6 (Thurs, Jan 21)</td>
                <td>Implementation details</td>
                <td>{ textbook } Ch. 8, 9.2</td>
                <td>
                  <NotesButton lecture="lecture_06_implementation" />
                </td>
                <td>
                  <Link inside href="syllabus.html#research-project">Project proposal</Link>{ " " }
                  (for those choosing the project final assessment option)
                </td>
              </tr>

              <tr>
                <td>Class 7 (Tues, Jan 26)</td>
                <td>Bayesian optimization theory (regret, information gain)</td>
                <td>{ textbook } Ch. 10.1-10.4</td>
                <td>
                  {/* FILLIN: lecture notes (TODO 10): <NotesButton lecture="lecture_07_theory" /> */}
                </td>
                <td>
                  Theory homework (coming soon)
                </td>
              </tr>

              <tr>
                <td colSpan="5" className="text-center">
                  <em>Part 2: Current Topics in Bayesian Optimization Research</em><br />
                  (Student-led presentations; see the <Link inside href="papers.html">special topics papers</Link>.)
                </td>
              </tr>

              {/* FILLIN: topics and papers for each day, once presenters sign up */}
              <tr>
                <td>Class 8 (Thurs, Jan 28)</td>
                <td>Special topic (TBD)</td>
                <td>{ specialTopicsReading }</td>
                <td></td>
                <td>{ paperReview }</td>
              </tr>

              <tr>
                <td>Class 9 (Tues, Feb 2)</td>
                <td>Special topic (TBD)</td>
                <td>{ specialTopicsReading }</td>
                <td></td>
                <td>{ paperReview }</td>
              </tr>

              <tr>
                <td>Class 10 (Thurs, Feb 4)</td>
                <td>Special topic (TBD)</td>
                <td>{ specialTopicsReading }</td>
                <td></td>
                <td>{ paperReview }</td>
              </tr>

              <tr>
                <td>Class 11 (Tues, Feb 9)</td>
                <td>Special topic (TBD)</td>
                <td>{ specialTopicsReading }</td>
                <td></td>
                <td>{ paperReview }</td>
              </tr>

              <tr>
                <td>Class 12 (Thurs, Feb 11)</td>
                <td>Special topic (TBD)</td>
                <td>{ specialTopicsReading }</td>
                <td></td>
                <td>{ paperReview }</td>
              </tr>

              <tr>
                <td colSpan="5" className="text-center">
                  <em>After Feb 11 (exact date TBD)</em><br />
                  <Link inside href="syllabus.html#research-project">Research project</Link>{ " " }
                  final presentations and code/proofs.
                </td>
              </tr>
            </tbody>
          </Table>
        </Section>
      </div>
    );
  }
}

export default Stat520PIndex;
