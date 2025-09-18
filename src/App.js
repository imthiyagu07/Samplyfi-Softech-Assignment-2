import 'antd/dist/reset.css';
import {useState, useEffect} from 'react'
import { Row, Col } from "antd";
import UserCard from './UserCard';
import './App.css'

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const deleteUser = (id) => {
    const filteredUser = users.filter((user) => user.id !== id)
    setUsers(filteredUser);
  }

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="spinner">
        <div className="rect1"></div>
        <div className="rect2"></div>
        <div className="rect3"></div>
        <div className="rect4"></div>
        <div className="rect5"></div>
      </div>
    )
  }

  return (
    <div style={{padding: "20px"}}>
      <Row gutter={[16, 16]}>
        {users.map(user => (
          <Col xs={24} sm={12} md={8} xl={6} key={user.id}>
            <UserCard user={user} deleteUser={deleteUser} />
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default App