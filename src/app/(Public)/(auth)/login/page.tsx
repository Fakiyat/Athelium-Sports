"use client";
import React, { useState } from "react";
import { Button, Checkbox, Form, Input, Flex, App } from "antd";
import { useRouter } from "next/navigation";
import { LockOutlined, UserOutlined } from "@ant-design/icons";

// import { useAuthStore } from "@/stores/useAuthStore";

function Login() {
  const router = useRouter();
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  // const login = useAuthStore((state) => state.login);
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);

  type FieldType = {
    email?: string;
    password?: string;
    remember?: boolean;
  };

  const handleLogin = async (values: FieldType) => {
    // const success = login(values.email, values.password);
    // console.log("Login success:", success); // Add this line

    // console.log("Base URL is :", baseUrl);
    // console.log("Client base URL:", process.env.NEXT_PUBLIC_API_BASE_URL);
    setLoading(true);
    try {
      const res = await fetch(`${baseUrl}/api/companies/business-login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      });
      if (!res.ok) {
        throw new Error("Invalid Credentials");
      }

      const data = await res.json();
      // // Save token to local storage
      // localStorage.setItem("access_token", data.access);
      // localStorage.setItem("refresh_token", data.refresh);

      // Now settings token in secure cookies using Nextjs api route
      const cookieRes = await fetch("/set-cookies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ access: data.access, refresh: data.refresh }), // stores both access and refresh tokens
      });
      // console.log("access", data.access, "Refresh", data.refresh);

      if (!cookieRes.ok) {
        message.error("Failed to set authentication cookie. Please try again.");
        setLoading(false);
        return;
      }

      message.success("Login Successful!!");
      router.push("/bookings");
    } catch (error: unknown) {
      if (error instanceof Error) {
        message.error(error.message);
      } else {
        message.error("Login Failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full  px-15 pt-25">
      <div>
        <h2 className="text-xl  text-black ">
          Get Started Now
          <p className="text-sm text-gray-400   ">
            Enter your credentials to access your account
          </p>
        </h2>
      </div>

      <Form name="login" layout="vertical" onFinish={handleLogin}>
        <Form.Item<FieldType>
          label="Email"
          name="email"
          hasFeedback
          validateDebounce={1000}
          rules={[
            {
              required: true,
              pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Please enter a valid email address",
            },
          ]}
        >
          <Input prefix={<UserOutlined />} placeholder="Email" allowClear />
        </Form.Item>
        <Form.Item<FieldType>
          label="Password"
          name="password"
          hasFeedback
          validateDebounce={1000}
          rules={[
            {
              required: true,
              min: 4,
              message: "Please enter a password with at least 4 characters",
            },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            type="password"
            placeholder="Password"
            // size="large"
          />
        </Form.Item>
        <Form.Item<FieldType>
          name="remember"
          valuePropName="checked"
          label={null}
        >
          <Flex justify="space-between" align="center">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <a href="">Forgot?</a>
          </Flex>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Log in
          </Button>
          <p className="text-center pt-8  text-sm">
            Don&apos;t have an account?{"  "}
            <span
              onClick={() => router.push("signup")}
              className=" text-blue-600 cursor-pointer underline"
            >
              Sign up
            </span>
          </p>
        </Form.Item>
      </Form>
    </div>
  );
}

export default Login;
