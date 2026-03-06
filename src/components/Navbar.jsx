// =============================================================================
// Navbar Component
// Demonstrates: Bootstrap Navbar for layout + styled-components accent bar
// =============================================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar as BSNavbar, Container, Nav } from 'react-bootstrap';
import styled from 'styled-components';

/* Styled-components: custom accent styling on top of Bootstrap Navbar */
const StyledNavbar = styled(BSNavbar)`
  background: rgba(15, 17, 26, 0.85) !important;
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  padding: 12px 0;

  .navbar-brand {
    font-weight: 700;
    font-size: 1.25rem;
    color: var(--text-primary) !important;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .nav-link {
    color: var(--text-secondary) !important;
    font-weight: 500;
    padding: 8px 16px !important;
    border-radius: 8px;
    transition: all 0.2s ease;

    &:hover, &.active {
      color: var(--text-primary) !important;
      background: rgba(108, 99, 255, 0.1);
    }

    &.active {
      color: var(--accent-light) !important;
    }
  }
`;

const BrandIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  font-size: 1.1rem;
`;

const Navbar = () => {
    const location = useLocation();

    return (
        <StyledNavbar expand="lg" variant="dark" sticky="top">
            <Container>
                {/* Brand with custom icon */}
                <BSNavbar.Brand as={Link} to="/">
                    <BrandIcon>🏥</BrandIcon>
                    HealthCare
                </BSNavbar.Brand>

                <BSNavbar.Toggle aria-controls="main-nav" />
                <BSNavbar.Collapse id="main-nav">
                    <Nav className="ms-auto">
                        <Nav.Link
                            as={Link}
                            to="/"
                            className={location.pathname === '/' ? 'active' : ''}
                        >
                            Dashboard
                        </Nav.Link>
                    </Nav>
                </BSNavbar.Collapse>
            </Container>
        </StyledNavbar>
    );
};

export default Navbar;
