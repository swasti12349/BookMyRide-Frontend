import React, { useState } from "react";
import LogoutButton from "./LogoutButton";
import axios from "axios";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  Steps,
  Spin,
  Result,
  message
} from "antd";
import { EnvironmentOutlined, CarOutlined, LoadingOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const RiderPanel = () => {
  const [step, setStep] = useState(0);
  const [driver, setDriver] = useState(null);

  const riderId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const pollRideStatus = (rideId) => {
    const timer = setInterval(async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/v1/rides/${rideId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = res.data;

        if (data.driverId) {
          clearInterval(timer);
          setDriver({
            driverId: data.driverId,
            status: data.driverStatus,
          });
          setStep(2);
        }

        if (data.tripStatus === "CANCELLED") {
          clearInterval(timer);
          message.error("Driver cancelled / No driver available");
          setStep(0);
        }
      } catch (error) {
        console.error("Polling error:", error);
      }
    }, 2000);
  };

  const onFinish = async (values) => {
    if (!riderId || !token) {
      message.error("User not logged in. Please login.");
      return;
    }

    setStep(1);

    const body = {
      riderId: Number(riderId),
      pickupLat: Number(values.pickupLat),
      pickupLng: Number(values.pickupLng),
      destLat: Number(values.destLat),
      destLng: Number(values.destLng),
    };

    try {
      const res = await axios.post(
        "http://localhost:8080/api/v1/rides",
        body,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Idempotency-Key": crypto.randomUUID(),
            "Content-Type": "application/json",
          },
        }
      );

      const data = res.data;

      if (!data.rideRequestId) {
        message.error("Ride request failed.");
        setStep(0);
        return;
      }

      pollRideStatus(data.rideRequestId);
    } catch (err) {
      console.error("Ride request error:", err);
      message.error("Ride request failed");
      setStep(0);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "#f5f7fa", 
      padding: "40px" 
    }}>
      <div style={{ 
        maxWidth: 600, 
        margin: "0 auto" 
      }}>


        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: 25 
        }}>
          <Title level={3} style={{ margin: 0 }}>🚗 Rider Dashboard</Title>
          <LogoutButton />
        </div>

        <Card 
          bordered={false}
          style={{
            borderRadius: 16,
            boxShadow: "0 5px 18px rgba(0,0,0,0.08)",
            padding: 10
          }}
        >
          <Title level={4} style={{ marginBottom: 16 }}>Book a Ride</Title>

          <Steps
            current={step}
            style={{ marginBottom: 25 }}
            items={[
              { title: "Enter Details" },
              { title: "Finding Driver" },
              { title: "Driver Assigned" },
            ]}
          />


          {step === 0 && (
            <Form layout="vertical" onFinish={onFinish}>
              <Form.Item label="Pickup Latitude" name="pickupLat" rules={[{ required: true }]}>
                <Input prefix={<EnvironmentOutlined />} placeholder="19.0760" size="large" />
              </Form.Item>

              <Form.Item label="Pickup Longitude" name="pickupLng" rules={[{ required: true }]}>
                <Input placeholder="72.8777" size="large" />
              </Form.Item>

              <Form.Item label="Destination Latitude" name="destLat" rules={[{ required: true }]}>
                <Input prefix={<CarOutlined />} placeholder="19.2183" size="large" />
              </Form.Item>

              <Form.Item label="Destination Longitude" name="destLng" rules={[{ required: true }]}>
                <Input placeholder="72.9781" size="large" />
              </Form.Item>

              <Button type="primary" htmlType="submit" block size="large">
                Request Ride
              </Button>
            </Form>
          )}


          {step === 1 && (
            <div style={{ textAlign: "center", padding: 40 }}>
              <Spin indicator={<LoadingOutlined style={{ fontSize: 46 }} spin />} />
              <Title level={5} style={{ marginTop: 20 }}>Finding the nearest driver...</Title>
              <Text type="secondary">Please wait...</Text>

              <div style={{
                width: "100%",
                height: 200,
                background: "#dfe6ee",
                borderRadius: 12,
                marginTop: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Text type="secondary">🗺️ Map Loading...</Text>
              </div>
            </div>
          )}


          {step === 2 && driver && (
            <Result
              status="success"
              title="Driver Assigned!"
              subTitle={`Driver ID: ${driver.driverId} — Driver en route 🚕`}
            />
          )}
        </Card>
      </div>
    </div>
  );
};

export default RiderPanel;
