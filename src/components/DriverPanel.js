import React, { useState, useEffect } from "react";
import {
  Card, Button, Typography, Tag, message, Switch,
  Space, Divider, Avatar, Badge
} from "antd";
import { CarOutlined, UserOutlined } from "@ant-design/icons";
import LogoutButton from "./LogoutButton";

const { Title, Text } = Typography;

const DriverPanel = () => {
  const [available, setAvailable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [incomingRide, setIncomingRide] = useState(null);

  const driverEmail = localStorage.getItem("userEmail");
  const token = localStorage.getItem("token"); 

  
  useEffect(() => {
    const fetchStatus = async () => {
      if (!driverEmail) return;
      try {
        const res = await fetch(
          `http://localhost:8080/api/v1/driver/status/${driverEmail}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) return;
        const data = await res.json();
        setAvailable(data.status === "AVAILABLE");
      } catch (e) {
        console.log("Could not fetch driver status");
      }
    };

    fetchStatus();
  }, [driverEmail, token]);

  
  const toggle = async (checked) => {
    const newStatus = checked ? "AVAILABLE" : "OFFLINE";
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/v1/driver/status", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, 
        },
        body: JSON.stringify({ email: driverEmail, status: newStatus }),
      });

      if (response.ok) {
        setAvailable(checked);
        message.success(`Status updated: ${newStatus}`);
      } else {
        const error = await response.text();
        message.error(error || "Failed to update");
      }

    } catch (err) {
      message.error("Server error");
    }

    setLoading(false);
  };

  return (
    <>
      <div
        style={{
          background: "linear-gradient(90deg, #2b5876, #4e4376)",
          padding: "18px 22px",
          marginBottom: 25,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#fff",
        }}
      >
        <Space>
          <Avatar size={48} style={{ backgroundColor: "#fff" }}>
            <UserOutlined style={{ color: "#4e4376" }} />
          </Avatar>
          <div>
            <Title level={4} style={{ color: "#fff", margin: 0 }}>Driver Dashboard</Title>
            <Text style={{ color: "#e2e2e2" }}>{driverEmail}</Text>
          </div>
        </Space>

        <LogoutButton />
      </div>

      <Card style={{ borderRadius: 14, boxShadow: "0px 8px 20px rgba(0,0,0,0.08)" }}>
        <Space size="large" style={{ marginBottom: 10 }}>
          <CarOutlined style={{ fontSize: 26, color: "#4e4376" }} />
          <Title level={4} style={{ margin: 0 }}>Driver Status</Title>
        </Space>

        <Space size="large">
          <Tag
            color={available ? "green" : "red"}
            style={{ padding: "6px 14px", fontSize: 15, fontWeight: 600, borderRadius: 20 }}
          >
            {available ? "AVAILABLE ✅" : "OFFLINE 💤"}
          </Tag>

          <Switch
            checked={available}
            onChange={toggle}
            loading={loading}
            size="large"
          />
        </Space>

        <Divider />

        <Card
          size="small"
          title="Incoming Ride"
          style={{ borderRadius: 10, background: "#fafafa", border: "1px solid #eee" }}
        >
          {incomingRide ? (
            <>
              <p><b>Pickup:</b> {incomingRide.pickup}</p>
              <p><b>Destination:</b> {incomingRide.destination}</p>
              <Button type="primary" block size="large">🚀 Accept Ride</Button>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: 15 }}>
              <Badge status="processing" text="Waiting for rides..." />
            </div>
          )}
        </Card>
      </Card>
    </>
  );
};

export default DriverPanel;
