"use client";
import React, { useState } from "react";
import { UserOutlined } from "@ant-design/icons";
import { Button, Form, Input, App, Tabs } from "antd";
import { useRouter } from "next/navigation";

// import { useAuthStore } from "@/stores/useAuthStore";
import PasswordRequirements from "../components/PasswordRequirements";

function Signup() {
  const [form] = Form.useForm();
  const router = useRouter();
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  // const signup = useAuthStore((state) => state.signup); // Using Zustand for state managment
  const { message } = App.useApp();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  // const [activeTab, setActiveTab] = useState("customer");

  const isLengthValid = password.length >= 8;
  const isCaseValid = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const isNumberOrSymbol = /[0-9!@#$%^&*]/.test(password);
  const passwordMatch = password === confirmPassword;

  const isFormValid =
    isLengthValid && isCaseValid && isNumberOrSymbol && passwordMatch;

  // Company signup state
  // const [companyForm] = Form.useForm();
  // const [companyLoading, setCompanyLoading] = useState(false);
  // const [companyPassword, setCompanyPassword] = useState("");
  // const [companyConfirmPassword, setCompanyConfirmPassword] = useState("");
  // const [companyPhoneNumber, setCompanyPhoneNumber] = useState("");
  // const [companyAddress, setCompanyAddress] = useState("");
  // const [companyName, setCompanyName] = useState("");

  // const isCompanyPasswordValid =
  //   companyPassword.length >= 8 &&
  //   /[a-z]/.test(companyPassword) &&
  //   /[A-Z]/.test(companyPassword) &&
  //   /[0-9!@#$%^&*]/.test(companyPassword);
  // const isCompanyPasswordMatch = companyPassword === companyConfirmPassword;
  // const isCompanyFormValid = isCompanyPasswordValid && isCompanyPasswordMatch;

  type FieldType = {
    full_name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    phone_number?: string;
    address?: string;
  };

  const handleFinish = async (values: FieldType) => {
    setLoading(true);
    try {
      const res = await fetch(`${baseUrl}/api/companies/business-signup/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: values.email,
          full_name: values.full_name,
          password: values.password,
          phone_number: values.phone_number,
          address: values.address,
        }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Registration failed");
      }

      message.success("Sign up  Successfull");
      router.push("/login");
    } catch (error: unknown) {
      if (error instanceof Error) {
        message.error(error.message);
      } else {
        message.error("Sign up Failed");
      }
    } finally {
      setLoading(false);
    }
    // ({
    //   username: values.username,
    //   email: values.email,
    //   password: values.password,
    //   confirmPassword: values.confirmPassword,
    // });
    // Saving Data to local storage

    // console.log("Form Values", values);
    // Redirect to login page
  };

  // const handleCompanyFinish = async (values: any) => {
  //   setCompanyLoading(true);
  //   try {
  //     const res = await fetch(
  //       "http://127.0.0.1:8000/api/company/business-signup/",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           email: values.email,
  //           full_name: values.full_name,
  //           password: values.password,
  //           company: values.company,
  //           phone_number: values.phone_number,
  //           address: values.address,
  //         }),
  //       }
  //     );
  //     if (!res.ok) {
  //       const errorData = await res.json();
  //       throw new Error(errorData.message || "Company registration failed");
  //     }
  //     message.success("Company Sign up Successfull");
  //     router.push("/login");
  //   } catch (error: unknown) {
  //     if (error instanceof Error) {
  //       message.error(error.message);
  //     } else {
  //       message.error("Company Sign up Failed");
  //     }
  //   } finally {
  //     setCompanyLoading(false);
  //   }
  // };
  // console.log("Form Values", form.getFieldsValue());

  return (
    <div className="w-full px-15 pt-15">
      <div>
        <h2 className="text-2xl font-Manrope text-black">
          Welcome to Athelium
          <p className="text-sm text-gray-400">Lets complete your profile</p>
        </h2>
      </div>

      <Form
        name="login"
        layout="vertical"
        form={form}
        onFinish={handleFinish}
        autoComplete="off"
      >
        {/*Username Field */}
        <Form.Item<FieldType> label="Full name" name="full_name">
          <Input prefix={<UserOutlined />} placeholder="Full name" allowClear />
        </Form.Item>
        {/*Email Field */}
        <Form.Item<FieldType>
          label="Email"
          name="email"
          hasFeedback
          validateDebounce={1000}
          rules={[
            {
              pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Please enter a valid email address",
            },
          ]}
        >
          <Input placeholder="Email" />
        </Form.Item>
        {/*Phone Number Field */}
        <Form.Item<FieldType>
          label="Phone Number"
          name="phone_number"
          rules={[
            { required: true, message: "Please enter your phone number" },
          ]}
        >
          <Input
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </Form.Item>
        {/*Address Field */}
        <Form.Item<FieldType> label="Address" name="address">
          <Input
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </Form.Item>
        {/*Passowrd Field */}
        <Form.Item<FieldType> label="Password" name="password">
          <Input.Password
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </Form.Item>
        <PasswordRequirements
          lengthValid={isLengthValid}
          caseValid={isCaseValid}
          numberValid={isNumberOrSymbol}
        />

        {/*Confirm Password Field */}
        <Form.Item<FieldType>
          label="Confirm Password"
          name="confirmPassword"
          required={true}
          dependencies={["password"]}
          hasFeedback
          validateDebounce={1000}
          rules={[
            {
              required: true,
              message: "Please input your password!",
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("The new password you entered do not match")
                );
              },
            }),
          ]}
        >
          <Input.Password
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Form.Item>

        <Form.Item>
          <Button
            block
            type="primary"
            htmlType="submit"
            disabled={!isFormValid}
          >
            Continue
          </Button>
        </Form.Item>
      </Form>
      <p className="text-center pt-2 text-sm">
        Already have an account?{" "}
        <span
          onClick={() => router.push("login")}
          className=" text-blue-600 cursor-pointer underline"
        >
          Login here
        </span>
      </p>
    </div>
  );
}

export default Signup;
