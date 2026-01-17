"use client";
import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";

import {
  Button,
  Divider,
  GetProp,
  Image,
  Input,
  Upload,
  UploadProps,
} from "antd";
import React, { useState } from "react";

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

const getBase64 = (img: FileType, callback: (url: string) => void) => {
  const reader = new FileReader();
  reader.addEventListener("load", () => callback(reader.result as string));
  reader.readAsDataURL(img);
};

const Basic: React.FC = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    businessNumber: "",
    website: "",
    address: "",
    zipCode: "",
    logo: null as File | null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("updated data", formData, formData.logo);
  };

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string>();
  {
    /*Upload Logo image */
  }
  const handleImageChange: UploadProps["onChange"] = (info) => {
    if (info.file.status === "uploading") {
      setLoading(true);
      return;
    }
    if (info.file.status === "done") {
      getBase64(info.file.originFileObj as FileType, (url) => {
        setLoading(false);
        setPreview(url);
      });
    }
  };
  {
    /*Upload button */
  }
  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 1, color: "gray" }}>Upload</div>
    </button>
  );

  {
    /*Number restion  for business numbers input */
  }
  const numberRestrict = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "businessNumber") {
      const numericValue = value.replace(/\D/g, "");
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className=" flex flex-col gap-[16px] sm:px-[32px] sm:py-[16px] md:px-[32px] md:py-[16px]     ">
      {/* Header */}

      <div className="flex flex-col  gap-[4] leading-[20px] ">
        <span className="text-[20px] font-semibold ">Basic</span>
        <span className="text-[14px] text-[#8A8A8A] ">
          Update your company profile, contact details and preferences to
          personalize your experience
        </span>
      </div>

      {/* Divider */}
      <div className="w-full">
        <Divider
          plain
          style={{
            margin: "0 auto",
            color: "#000",
            borderColor: "#E5E5E5",
          }}
        />
      </div>

      {/* Logo Upload */}
      <div className="flex flex-col items-start gap-[16px] ">
        <Upload
          name="avatar"
          listType="picture-circle"
          className="avatar-uploader"
          showUploadList={false}
          onChange={handleImageChange}
        >
          {preview ? (
            <img
              src={preview}
              alt="avatar"
              style={{ width: "100%" }}
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            uploadButton
          )}
        </Upload>

        <div className="flex flex-col leading-[14px] gap-[4px] ">
          <span className="text-[14px] font-semibold">Company Logo</span>
          <span className="text-[12px] text-[#8A8A8A] font-semibold">
            PNG, JPEG under 5MB
          </span>
        </div>
      </div>

      {/* Contact Section Divider */}
      <div className="w-full">
        <Divider
          orientation="left"
          plain
          style={{
            margin: "0 auto  ",
            gap: "10px",
            color: "#000",
            fontWeight: "500",
            fontSize: "16px",
            lineHeight: "24px",
            borderColor: "#E5E5E5",
          }}
        >
          CONTACT
        </Divider>
      </div>
      {/* Contact Section  */}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]  ">
          <div className="grid gap-[12px]">
            <label className="block text-sm font-medium text-gray-700 ">
              Company Name
            </label>
            <Input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter company name"
            />
          </div>

          <div className="grid gap-[12px]">
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </div>

          <div className="grid gap-[12px]">
            <label className="block text-sm font-medium text-gray-700">
              Business number
            </label>
            <Input
              type="number"
              pattern="[0-9]*"
              name="businessNumber"
              inputMode="numeric"
              value={formData.businessNumber}
              onChange={handleChange}
              onInput={numberRestrict}
              placeholder="Enter business number"
            />
          </div>

          <div className="grid gap-[12px]">
            <label className="block text-sm font-medium text-gray-700">
              Website
            </label>
            <Input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="Enter website"
            />
          </div>

          <div className="grid gap-[12px]">
            <label className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <Input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
            />
          </div>

          <div className="grid gap-[12px]">
            <label className="block text-sm font-medium text-gray-700">
              Zip/postal code
            </label>
            <Input
              type="text"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              placeholder="Enter zip/postal code"
            />
          </div>
        </div>
        <div className="pt-[16px]">
          <Button type="primary" htmlType="submit" className="w-full sm:w-auto">
            Update details
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Basic;
