import React, { useState } from "react";
import styled from "@emotion/styled";
import { useTodo } from "../../contexts/TodoContext";
import { FaEye, FaEyeSlash, FaCheckCircle, FaCoffee } from "react-icons/fa";

/* 🔹 Animations */
const float = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
`;
const fadeIn = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
const gradientShift = `
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

/* 🔹 Success Popup Styles - Coffee Theme */
const SuccessPopup = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: linear-gradient(135deg, #8d6e63 0%, #6d4c41 50%, #5d4037 100%);
  color: #fff8e1;
  padding: 2.5rem 2rem;
  border-radius: 16px;
  box-shadow: 
    0 20px 40px rgba(93, 64, 55, 0.4),
    0 0 0 1px rgba(255, 248, 225, 0.1);
  z-index: 1000;
  text-align: center;
  animation: fadeIn 0.5s ease-out;
  min-width: 320px;
  max-width: 400px;
  border: 1px solid rgba(255, 248, 225, 0.2);
  backdrop-filter: blur(10px);
`;

const SuccessIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1.5rem;
  animation: bounce 0.8s ease-in-out;
  color: #d4a574;
  filter: drop-shadow(0 4px 8px rgba(212, 165, 116, 0.3));

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-15px);
    }
    60% {
      transform: translateY(-7px);
    }
  }
`;

const SuccessMessage = styled.h3`
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff8e1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const SuccessSubtext = styled.p`
  margin: 0 0 2rem 0;
  opacity: 0.9;
  font-size: 1rem;
  line-height: 1.5;
  color: #f5e6d3;
`;

const CoffeeIcon = styled(FaCoffee)`
  font-size: 1.2rem;
  margin-right: 0.5rem;
`;

const ContinueButton = styled.button`
  background: linear-gradient(135deg, #d4a574 0%, #b8956a 100%);
  border: 2px solid rgba(255, 248, 225, 0.3);
  color: #3d2817;
  padding: 1rem 2rem;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 700;
  font-size: 1rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-shadow: 0 4px 12px rgba(212, 165, 116, 0.3);
  min-width: 200px;

  &:hover {
    background: linear-gradient(135deg, #e6b17e 0%, #c9a076 100%);
    border-color: rgba(255, 248, 225, 0.5);
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(212, 165, 116, 0.4);
  }

  &:active {
    transform: translateY(-1px);
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(61, 40, 23, 0.8);
  backdrop-filter: blur(8px);
  z-index: 999;
  animation: fadeIn 0.3s ease-out;
`;

/* 🔹 Loader Styles */
const LoaderOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(-45deg, #3e2723, #4e342e, #5d4037, #6d4c41);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const GreetingMessage = styled.div`
  color: #fff8e1;
  font-size: 2rem;
  font-weight: 300;
  margin-bottom: 2rem;
  text-align: center;
  animation: fadeIn 0.5s ease-in;
`;

/* 🔹 Brand + Layout Components */
const AppBrand = styled.div`
  position: absolute;
  top: 2rem;
  left: 2rem;
  color: #fff8e1;
  font-size: 1.5rem;
  font-weight: 300;
  letter-spacing: 2px;
  z-index: 2;

  span {
    font-weight: 600;
    color: #d7ccc8;
  }
`;

const Section = styled.section`
  ${float}
  ${fadeIn}
  ${gradientShift}
  min-height: 100vh;
  background: linear-gradient(-45deg, #3e2723, #4e342e, #5d4037, #6d4c41);
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  position: relative;
`;

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: calc(100vh - 73px);
  padding: 2rem;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;
`;

const LeftImage = styled.div`
  flex: 1;
  min-width: 300px;
  display: flex;
  justify-content: center;
  animation: fadeIn 1s ease-out;
  position: relative;

  img {
    width: 100%;
    max-width: 480px;
    filter: drop-shadow(0 20px 40px rgba(0,0,0,0.5)) sepia(0.3) saturate(0.8) hue-rotate(-10deg);
    animation: float 6s ease-in-out infinite;
  }
`;

const RightForm = styled.div`
  min-width: 320px;
  max-width: 320px;
  min-height: 320px;
  background: linear-gradient(135deg, rgba(255, 248, 240, 0.98) 0%, rgba(250, 240, 230, 0.96) 100%);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  animation: fadeIn 1s ease-out 0.3s both;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #4e342e 0%, #6d4c41 50%, #8d6e63 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 2px;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #5d4037;
  margin-bottom: 1.5rem;
  font-size: 0.85rem;
  opacity: 0.85;
  line-height: 1.3;
`;

const InputBox = styled.div`
  position: relative;
  margin-bottom: 1.8rem;
  width: 100%;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  outline: none;
  border: none;
  color: #3e2723;
  font-size: 0.9em;
  background: transparent;
  border-left: 2px solid #5d4037;
  border-bottom: 2px solid #5d4037;
  transition: all 0.3s ease;
  border-bottom-left-radius: 6px;

  &:valid ~ span,
  &:focus ~ span {
    transform: translateX(8px) translateY(-24px);
    font-size: 0.7em;
    padding: 3px 8px;
    background: #5d4037;
    color: #fff8e1;
    border-radius: 4px;
  }

  &:valid,
  &:focus {
    border: 2px solid #5d4037;
    border-radius: 6px;
  }
`;

const InputLabel = styled.span`
  position: absolute;
  left: 0;
  padding: 10px;
  pointer-events: none;
  font-size: 12px;
  color: #5d4037;
  text-transform: uppercase;
  transition: all 0.3s ease;
`;

const TogglePassword = styled.div`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #795548;
  font-size: 1rem;
  z-index: 3;

  &:hover { color: #5d4037; }
`;

const Button = styled.button`
  height: 42px;
  width: 100px;
  border-radius: 6px;
  border: 2px solid #5d4037;
  cursor: pointer;
  background-color: transparent;
  transition: all 0.5s ease;
  text-transform: uppercase;
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 600;
  color: #5d4037;
  display: block;
  margin: 0.5rem auto 0;

  &:hover {
    background-color: #5d4037;
    color: #fff8e1;
    transform: translateY(-2px);
  }
`;

const SwitchText = styled.p`
  text-align: center;
  color: #5d4037;
  font-size: 0.8rem;
  margin-top: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: #3e2723;
    text-decoration: underline;
  }
`;

const Login = () => {
  const { dispatch, api } = useTodo();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("🟤 Form submitted in mode:", isRegister ? "Register" : "Login");

    if (!username || !password) {
      alert("Please enter both fields!");
      return;
    }

    setIsLoading(true);

    try {
      if (isRegister) {
        // Handle registration
        const url = "http://localhost:5000/register";
        console.log("📩 Sending request to:", url);

        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (data.success) {
          // Show success popup instead of alert
          setShowSuccessPopup(true);
          console.log("✅ Registration successful!");
        } else {
          alert(data.message || "Registration failed");
        }
      } else {
        // Handle login using the context API
        console.log("🔐 Attempting login for:", username);
        const result = await api.login(username, password);
        
        if (result.success) {
          console.log("✅ Login successful");
        } else {
          alert(result.message || "Login failed");
        }
      }
    } catch (err) {
      console.error("❌ Error:", err);
      alert("⚠️ Backend connection error. Make sure server.js is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinue = () => {
    setShowSuccessPopup(false);
    setIsRegister(false);
    setUsername("");
    setPassword("");
  };

  // Show loading screen
  if (isLoading) {
    return (
      <LoaderOverlay>
        <GreetingMessage>
          {isRegister ? "Creating your account..." : "Welcome back!"}
        </GreetingMessage>
      </LoaderOverlay>
    );
  }

  return (
    <Section>
      <AppBrand>
        <span>☕</span> BrewTasks
      </AppBrand>

      {/* Success Popup */}
      {showSuccessPopup && (
        <>
          <Overlay />
          <SuccessPopup>
            <SuccessIcon>
              <FaCheckCircle />
            </SuccessIcon>
            <SuccessMessage>Welcome to BrewTasks! 🎉</SuccessMessage>
            <SuccessSubtext>
              Your account has been brewed to perfection! ☕<br />
              You can now log in and start organizing your tasks.
            </SuccessSubtext>
            <ContinueButton onClick={handleContinue}>
              <CoffeeIcon />
              Start Brewing Tasks
            </ContinueButton>
          </SuccessPopup>
        </>
      )}

      <Container>
        <LeftImage>
          <img
            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
            alt="login visual"
          />
        </LeftImage>

        <RightForm>
          <Title>{isRegister ? "CREATE ACCOUNT" : "WELCOME"}</Title>
          <Subtitle>
            {isRegister
              ? "Join BrewTasks and get organized today ☕"
              : "Brew productivity, one task at a time"}
          </Subtitle>

          <form onSubmit={handleLogin}>
            <InputBox>
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="off"
              />
              <InputLabel>Username</InputLabel>
            </InputBox>

            <InputBox>
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
              <InputLabel>Password</InputLabel>
              <TogglePassword onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </TogglePassword>
            </InputBox>

            <Button type="submit">{isRegister ? "REGISTER" : "LOGIN"}</Button>

            <SwitchText
              onClick={(e) => {
                e.preventDefault();
                setIsRegister(!isRegister);
              }}
            >
              {isRegister
                ? "Already have an account? Login"
                : "New here? Register"}
            </SwitchText>
          </form>
        </RightForm>
      </Container>
    </Section>
  );
};

export default Login;