import React from 'react';
import { Table } from 'reactstrap';
import { Link, Section, SmallH2 } from '../../components/utils.js';
import paperData from './stat520p_2027_papers.json';


// Papers grouped by their "Group" field, in order of first appearance
const groups = [...new Set(paperData.map((row) => row["Group"]))];


class Stat520PPapers extends React.Component {
  render() {
    return (
      <div className="col-12">
        <Section first>
          <SmallH2>
            Special Topics Papers
          </SmallH2>
          <p>
            The following is a list of suggested papers to cover in the second half of the course.
            There are 5 special-topics classes with up to 2 papers each, so we won't cover every paper on this list.
            If there are only a few presenters, the high-dimensional BO papers take priority.
            I am also open to other paper recommendations!
          </p>
          <Table striped hover>
            <thead>
              <tr>
                <th>Title</th>
                <th>Topics</th>
                <th>Authors</th>
                <th>Venue</th>
                <th>Link</th>
              </tr>
            </thead>

            <tbody>
              {groups.map((group) => [
                <tr key={ group }>
                  <td colSpan="5" className="text-center"><em>{ group }</em></td>
                </tr>,
                ...paperData.filter((row) => row["Group"] === group).map((row) => (
                  <tr key={ row["URL"] }>
                    <td>
                      { row["Paper"] }
                    </td>
                    <td>
                      { row["Tags"] }
                    </td>
                    <td>
                      { row["Authors"] }
                    </td>
                    <td>
                      { row["Venue"] || "arXiv" }, { row["Date"] }
                    </td>
                    <td>
                      <Link className="btn btn-pdf btn-sm" role="button" href={ row["URL"] }>PDF</Link>
                    </td>
                  </tr>
                )),
              ])}
            </tbody>
          </Table>
        </Section>
      </div>
    );
  }
}

export default Stat520PPapers;
