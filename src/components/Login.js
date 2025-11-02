import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  Radio,
  Divider,
  message
} from "antd";
import {
  UserOutlined,
  CarOutlined,
  LockOutlined,
  LoginOutlined,
} from "@ant-design/icons";

import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const Login = ({ onLoginSuccess }) => {
  const [role, setRole] = useState("RIDER");
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      const payload = {
        email: values.email,
        password: values.password,
        role: role
      };

      const res = await api.post("/api/v1/auth/login", payload);
      const { token, email, role: userRole, userId } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userRole", userRole);
      localStorage.setItem("userId", userId);

      message.success("Login successful ✅");

      onLoginSuccess(userRole);

      if (userRole === "DRIVER") {
        navigate("/driver/dashboard");
      } else {
        navigate("/rider/dashboard");
      }

    } catch (err) {
      message.error(err.response?.data || "Invalid email or password ❌");
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f0f2f5"
    }}>
      <Card style={{ width: 380, borderRadius: 12, paddingBottom: 10 }}>
        <Title level={3} style={{ textAlign: "center", marginBottom: 5 }}>
          🚖 BMR Login
        </Title>

        <Divider style={{ margin: "12px 0" }} />

        <Radio.Group
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ display: "flex", justifyContent: "center", marginBottom: 15 }}
        >
          <Radio.Button value="RIDER">
            <UserOutlined /> Rider
          </Radio.Button>
          <Radio.Button value="DRIVER">
            <CarOutlined /> Driver
          </Radio.Button>
        </Radio.Group>

        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item label="Email" name="email" rules={[{ required: true }]}>
            <Input prefix={<UserOutlined />} placeholder="email@example.com" />
          </Form.Item>

          <Form.Item label="Password" name="password" rules={[{ required: true }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="••••••••" />
          </Form.Item>

          <Button
            type="primary"
            block
            size="large"
            icon={<LoginOutlined />}
            onClick={() => form.submit()}
          >
            Login as {role}
          </Button>
        </Form>

        <Divider />

        <Text style={{ display: "block", textAlign: "center" }}>
          Don’t have an account?{" "}
          <span
            style={{ color: "#1677ff", cursor: "pointer" }}
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </Text>
      </Card>
    </div>
  );
};

export default Login;
