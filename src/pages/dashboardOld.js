import dynamic from 'next/dynamic';
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';
import Tab from 'react-bootstrap/Tab';
const SongsList = dynamic(() => import('../components/Dashboard/Admin/SongsList'));
const UploadSong = dynamic(() => import('../components/Dashboard/Admin/UploadSong'));
const SongRemove = dynamic(() => import('../components/Dashboard/Admin/SongRemove'), {
  ssr: false,
});


export default function Dashboard() {

  return (
    <Tab.Container id="left-tabs-example" defaultActiveKey="1">
      <Row>
        <Col xs={6} sm={6} md={3} lg={2} className="bg-color">
          <Nav variant="pills" className="flex-column h-100 p-3" style={{backgroundColor: 'rgba(33,37,45,1)'}}>
            {
              navkeys.map(nav => (
                <Nav.Item key={nav.key}>
                  <Nav.Link style={{backgroundColor: 'rgb(12 17 26)'}} className="btn text-light" eventKey={nav.key}>{nav.item}</Nav.Link>
                </Nav.Item>
              ))
            }
          </Nav>
        </Col>
        <Col xs={6} sm={6} md={9} lg={9} className="mx-auto my-4">
          <Tab.Content >
            <Tab.Pane eventKey="1">
              <SongsList/>
              <SongRemove/>
            </Tab.Pane>
            <Tab.Pane eventKey="2">
              <UploadSong/>
            </Tab.Pane>
            <Tab.Pane eventKey="3">
              {/* <Sonnet /> */} now2
            </Tab.Pane>
            <Tab.Pane eventKey="4">
              {/* <Sonnet /> */} now3
            </Tab.Pane>
          </Tab.Content>
        </Col>
      </Row>
    </Tab.Container>
  );
}

const navkeys = [
  {
    key : 1,
    item : 'Songs List'
  },
  {
    key : 2,
    item : 'Add Song'
  },
  {
    key : 3,
    item : 'Update Slide'
  },
  {
    key : 4,
    item : 'Customers List'
  },
]
