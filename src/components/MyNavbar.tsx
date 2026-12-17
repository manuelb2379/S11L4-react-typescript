import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink } from 'react-router';
import { useAppSelector } from '../redux/hooks';

const MyNavbar = () => {
	const savedCount = useAppSelector((state) => state.saved.content.length); // quanti articoli sono salvati

	return (
		<Navbar expand="md" bg="dark" data-bs-theme="dark">
			<Container>
				<Navbar.Brand as={Link} to="/">
					Spaceflight News
				</Navbar.Brand>
				<Navbar.Toggle aria-controls="main-navbar" />
				<Navbar.Collapse id="main-navbar">
					{/* link alle pagine */}
					<Nav className="ms-auto">
						<Nav.Link as={NavLink} to="/" end>
							Notizie
						</Nav.Link>
						<Nav.Link as={NavLink} to="/salvati">
							Salvate ({savedCount})
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNavbar;