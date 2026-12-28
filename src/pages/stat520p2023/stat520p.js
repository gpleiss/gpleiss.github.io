import React from 'react';
import {
  NavLink,
  Outlet,
} from "react-router-dom";
import {
  Nav,
  NavItem,
} from "reactstrap";
import { H1, H2, Header, Link } from '../../components/utils.js';


class NavLinkCustom extends React.Component {
  render() {
    return (
      <NavLink to={ this.props.to } className="nav-link" active={({ isActive, _ }) => isActive}>
        { this.props.children }
      </NavLink>
    );
  }
}


class Stat520P extends React.Component {
  render() {
    return (
      <div>
        <Header className="bg-gradient-secondary pt-10 pb-5 shadow-bottom">
          <H1 mb="0">STAT520P: Bayesian Optimization</H1>
          <H2>Oct-Dec 2023</H2>
        </Header>

        <div className="container">
          <div className="row">
            <div className="col-xs-12 pt-5 mb-5">
              <p>
                <em>This is the archived 2023 offering.</em>{" "}
                For the current offering, see <Link href="/teaching/stat520p/">STAT 520P (2027)</Link>.
              </p>
              <Nav tabs>
                <NavItem>
                  <NavLinkCustom to="/teaching/stat520p2023/">Course Homepage</NavLinkCustom>
                </NavItem>
                <NavItem>
                  <NavLinkCustom to="/teaching/stat520p2023/syllabus.html">Syllabus</NavLinkCustom>
                </NavItem>
                <NavItem>
                  <NavLinkCustom to="/teaching/stat520p2023/papers.html">Special Topics Papers</NavLinkCustom>
                </NavItem>
                <NavItem>
                  <Link className="nav-link" href="https://canvas.ubc.ca/courses/135093">Canvas Course Page</Link>
                </NavItem>
                <NavItem>
                  <Link className="nav-link" href="https://bayesoptbook.com#download">Textbook</Link>
                </NavItem>
                <NavItem>
                  <Link className="nav-link" href="https://github.com/gpleiss/gp_bo_demos">Demos</Link>
                </NavItem>
              </Nav>
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    );
  }
}

export default Stat520P;
