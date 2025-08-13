import Link from 'next/link';
import { Navbar, Nav, Container, Form, Button, NavDropdown } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';

import { searchHistoryAtom } from '../store';
import { addToHistory } from '../lib/userData';
import { readToken, removeToken } from '../lib/authenticate';

export default function MainNav() {
  const [searchField, setSearchField] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const token = mounted ? readToken() : null;

  async function handleSubmit(e) {
    e.preventDefault();
    setIsExpanded(false);
    const queryString = `title=true&q=${encodeURIComponent(searchField)}`;

    if (token) {
      setSearchHistory(await addToHistory(queryString));
    }
    router.push(`/artwork?${queryString}`);
  }

  function logout() {
    setIsExpanded(false);
    removeToken();
    router.push('/login');
  }

  return (
    <>
      <Navbar
        expanded={isExpanded}
        onToggle={() => setIsExpanded(!isExpanded)}
        expand="lg"
        className="lg fixed-top navbar-dark bg-primary"
      >
        <Container>
          <Navbar.Brand>
            Lena Park {mounted && token && <>- Welcome {token.userName}</>}
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            {}
            <Nav className="me-auto">
              <Link href="/" passHref legacyBehavior>
                <Nav.Link
                  onClick={() => setIsExpanded(false)}
                  active={router.pathname === '/'}
                >
                  Home
                </Nav.Link>
              </Link>

              {mounted && token && (
                <Link href="/search" passHref legacyBehavior>
                  <Nav.Link
                    onClick={() => setIsExpanded(false)}
                    active={router.pathname === '/search'}
                  >
                    Advanced Search
                  </Nav.Link>
                </Link>
              )}
            </Nav>

            {}
            {mounted && token && (
              <Form className="d-flex" onSubmit={handleSubmit}>
                <Form.Control
                  type="search"
                  placeholder="Search"
                  className="me-2"
                  aria-label="Search"
                  value={searchField}
                  onChange={(e) => setSearchField(e.target.value)}
                />
                <Button type="submit" variant="success">
                  Search
                </Button>
              </Form>
            )}

            {}
            <Nav className="ms-3">
              {mounted && token ? (
                <NavDropdown title={token.userName} id="basic-nav-dropdown">
                  <Link href="/favourites" passHref legacyBehavior>
                    <NavDropdown.Item onClick={() => setIsExpanded(false)}>
                      Favourites
                    </NavDropdown.Item>
                  </Link>
                  <Link href="/history" passHref legacyBehavior>
                    <NavDropdown.Item onClick={() => setIsExpanded(false)}>
                      Search History
                    </NavDropdown.Item>
                  </Link>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
                </NavDropdown>
              ) : (
                <Nav>
                  <Link href="/register" passHref legacyBehavior>
                    <Nav.Link
                      onClick={() => setIsExpanded(false)}
                      active={router.pathname === '/register'}
                    >
                      Register
                    </Nav.Link>
                  </Link>
                  <Link href="/login" passHref legacyBehavior>
                    <Nav.Link
                      onClick={() => setIsExpanded(false)}
                      active={router.pathname === '/login'}
                    >
                      Login
                    </Nav.Link>
                  </Link>
                </Nav>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <br />
      <br />
    </>
  );
}
