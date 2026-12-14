import { useContext, useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const authContext = useContext(AuthContext);

    function login() {
        const isAdmin =
            username === "1" && password === "1";
        const isGuest =
            username === "2" && password === "1";
        if (isAdmin || isGuest) {
            authContext.setToken("1234");
            authContext.setRole(isAdmin ? "admin" : "guest");
            navigate("/dashboard");
        } else {
            alert("Invalid username or password");
        }
    }



    return (
        <main className="login-page">
            <Container className="login-card">
                <div className="login-logo">
                    <img
                        src="/logo.jpg"
                        alt="DeviceNest Logo"
                        className="img-fluid"
                    />
                </div>

                <h1 className="my-3">Login to your account</h1>
                <Form>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />

                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </Form.Group>
                    <Button onClick={login}>Login</Button>
                </Form>
            </Container>
        </main>
    );
}
