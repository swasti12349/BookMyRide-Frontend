import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  Radio,
  Divider,
  message,
  notification,
} from "antd";
import {
  UserOutlined,
  CarOutlined,
  LockOutlined,
  PhoneOutlined,
  NumberOutlined,
  EnvironmentOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const Signup = () => {
  const [role, setRole] = useState("RIDER");
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      const payload =
        role === "DRIVER"
          ? {
              name: values.name,
              email: values.email,
              password: values.password,
              phone: values.phone,
              vehicle_number: values.vehicle_number,
              lat: values.lat,
              lng: values.lng,
              role,
            }
          : {
              name: values.name,
              email: values.email,
              password: values.password,
              phone: values.phone,
              role,
            };

      await api.post("/api/v1/auth/register", payload);

      message.success(
      "Registration Successful"
      );

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      message.error(err.response?.data || "Signup failed ❌");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f2f5",
        padding: "20px",
      }}
    >
      <Card style={{ width: 420, borderRadius: 8, padding: "12px" }}>
        <Title level={3} style={{ textAlign: "center", marginBottom: 20 }}>
          🚖 Create Account
        </Title>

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
          <Form.Item label="Full Name" name="name" rules={[{ required: true }]}>
            <Input prefix={<UserOutlined />} placeholder="John Doe" />
          </Form.Item>

          <Form.Item label="Email" name="email" rules={[{ required: true }]}>
            <Input prefix={<UserOutlined />} placeholder="email@example.com" />
          </Form.Item>

          <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
            <Input prefix={<PhoneOutlined />} placeholder="9876543210" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="••••••••" />
          </Form.Item>

          {role === "DRIVER" && (
            <>
              <Form.Item
                label="Vehicle Number"
                name="vehicle_number"
                rules={[{ required: true }]}
              >
                <Input prefix={<NumberOutlined />} placeholder="MH12AB1234" />
              </Form.Item>

              <Form.Item
                label="Latitude"
                name="lat"
                rules={[{ required: true }]}
              >
                <Input prefix={<EnvironmentOutlined />} placeholder="19.0760" />
              </Form.Item>

              <Form.Item
                label="Longitude"
                name="lng"
                rules={[{ required: true }]}
              >
                <Input prefix={<EnvironmentOutlined />} placeholder="72.8777" />
              </Form.Item>
            </>
          )}

          <Button
            type="primary"
            block
            size="large"
            icon={<UserAddOutlined />}
            onClick={() => form.submit()}
            style={{ marginTop: 10 }}
          >
            Register as {role}
          </Button>
        </Form>

        <Divider />

        <Text style={{ display: "block", textAlign: "center" }}>
          Already have an account?{" "}
          <span
            style={{ color: "#1677ff", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </Text>
      </Card>
    </div>
  );
};

export default Signup;
