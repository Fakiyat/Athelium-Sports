import { Button, Drawer, Form, Input, message, Select, Switch } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { Members } from "./types";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (newMember: Members) => void;
  onUpdate: (id: string, updated: Partial<Members>) => void;
  initialValues?: Members | null;
}
// Role mapping for display and value consistency
const ROLE_OPTIONS = [
  { value: 1, label: "Admin" },
  { value: 2, label: "Customer" },
  { value: 3, label: "User" },
];

// // Helper function to get role display name
// const getRoleDisplayName = (role: any): string => {
//   if (typeof role === "number") {
//     const roleOption = ROLE_OPTIONS.find((r) => r.value === role);
//     return roleOption ? roleOption.label : `Role ${role}`;
//   }
//   if (typeof role === "object" && role?.name) {
//     return role.name;
//   }
//   if (typeof role === "string") {
//     // If it's a string number, convert and find label
//     const roleId = parseInt(role);
//     if (!isNaN(roleId)) {
//       const roleOption = ROLE_OPTIONS.find((r) => r.value === roleId);
//       return roleOption ? roleOption.label : role;
//     }
//     return role;
//   }
//   return "Unknown Role";
// };

// // Helper function to get role value for form
// const getRoleValue = (role: any): number | undefined => {
//   if (typeof role === "number") {
//     return role;
//   }
//   if (typeof role === "string") {
//     const parsed = parseInt(role);
//     return isNaN(parsed) ? undefined : parsed;
//   }
//   if (typeof role === "object" && role?.id) {
//     return typeof role.id === "number" ? role.id : parseInt(role.id);
//   }
//   return undefined;
// };

export const MembersFormModal = ({
  open,
  onClose,
  onSubmit,
  initialValues,
  onUpdate,
}: Props) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEditMode = !!initialValues;
  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  const handleFinish = async (values: Members) => {
    setLoading(true);

    try {
      if (isEditMode && initialValues?.key) {
        // For edit mode, only send the updated fields
        const updateData = { ...values };

        // Remove password fields if they're empty in edit mode
        if (!updateData.password || updateData.password.trim() === "") {
          delete updateData.password;
        }
        if (
          !updateData.confirmPassword ||
          updateData.confirmPassword.trim() === ""
        ) {
          delete updateData.confirmPassword;
        }

        onUpdate(initialValues.key, updateData);
        message.success("Member updated successfully");
      } else {
        // For add mode, ensure all required fields are present
        onSubmit(values);
        message.success("Member added successfully");
      }

      form.resetFields();
      onClose();
    } catch (error) {
      console.error("Form submission error:", error);
      // Error message is already handled in the parent component
    } finally {
      setLoading(false);
    }
  };

  // Reset form on manual close
  const handleDrawerClose = () => {
    form.resetFields();
    onClose();
  };

  // For editing form
  useEffect(() => {
    if (open) {
      if (initialValues) {
        // For edit mode, set values but clear password fields
        const editValues = { ...initialValues };
        delete editValues.password;
        delete editValues.confirmPassword;

        // Set the role value properly
        const roleValue =
          typeof editValues.role === "number"
            ? editValues.role
            : typeof editValues.role === "string"
            ? parseInt(editValues.role)
            : editValues.role?.id || 1;
        editValues.role = roleValue;
        setSelectedRole(roleValue);

        form.setFieldsValue(editValues);
      } else {
        form.resetFields();
      }
    }
  }, [initialValues, open, form]);

  return (
    <Drawer
      title={
        <div className="flex justify-between items-center w-full">
          <span className="text-medium font-bold">
            {isEditMode ? "Edit Member" : "New Member"}
          </span>
          <CloseOutlined
            onClick={handleDrawerClose}
            style={{
              cursor: "pointer",
              fontSize: "16px",
              color: "grey",
            }}
          />
        </div>
      }
      key="Member Form"
      placement="right"
      onClose={handleDrawerClose}
      maskClosable={false}
      open={open}
      width={550}
      closeIcon={false}
      styles={{
        wrapper: {
          margin: "14px",
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid #0ACC00",
          position: "fixed",
        },
        body: { padding: "24px", overflow: "hidden" },
        header: { position: "relative" },
      }}
      className="!backdrop-blur-sm"
      footer={
        <div className="flex items-center gap-3 justify-end">
          <Button
            onClick={handleDrawerClose}
            style={{
              color: "red",
              backgroundColor: "#FFCCCC",
              border: "1px solid #F5C2C7",
              opacity: 1,
            }}
            icon={<CloseOutlined size={10} />}
          />
          <Button
            type="primary"
            block
            loading={loading}
            onClick={() => form.submit()}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-2 rounded"
          >
            {isEditMode ? "Update Member" : "Add Member"}
          </Button>
        </div>
      }
    >
      <Form
        id="members-form"
        layout="vertical"
        form={form}
        onFinish={handleFinish}
        size="middle"
        initialValues={{
          full_name: initialValues?.full_name || "",
          email: initialValues?.email || "",
          password: "",
          confirmPassword: "",
          phone_number: initialValues?.phone_number || "",
          address: initialValues?.address || "",
          role: initialValues?.role || "",
          status: initialValues?.status ?? true,
        }}
      >
        <div
          className="grid lg:grid-cols-1 gap-4 w-full"
          style={{ height: "auto" }}
        >
          {/* Full Name */}
          <Form.Item
            name="full_name"
            label="Full Name"
            style={{ marginBottom: 0 }}
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>

          {/* Email */}
          <Form.Item
            name="email"
            label="Email"
            style={{ marginBottom: 0 }}
            rules={[
              { required: true, message: "Please enter an email address" },
              { type: "email", message: "Please enter a valid email address" },
            ]}
          >
            <Input placeholder="Enter email address" />
          </Form.Item>

          {/* Password */}
          <Form.Item
            name="password"
            label="Password"
            style={{ marginBottom: 0 }}
            rules={[
              {
                required: !isEditMode,
                message: "Please enter a password",
              },
              {
                min: 6,
                message: "Password must be at least 6 characters long",
              },
            ]}
          >
            <Input.Password
              placeholder={
                isEditMode
                  ? "Leave blank to keep current password"
                  : "Enter password"
              }
            />
          </Form.Item>

          {/* Confirm Password */}
          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={["password"]}
            hasFeedback
            style={{ marginBottom: 0 }}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  const password = getFieldValue("password");

                  // If no password is entered in edit mode, don't require confirmation
                  if (isEditMode && !password && !value) {
                    return Promise.resolve();
                  }
                  // If in add mode and no password, require it
                  if (!isEditMode && !password) {
                    return Promise.reject(
                      new Error("Please enter a password first")
                    );
                  }

                  // If password is entered, confirmation is required
                  if (password && !value) {
                    return Promise.reject(
                      new Error("Please confirm your password")
                    );
                  }

                  // If both are entered, they must match
                  if (password && value && password !== value) {
                    return Promise.reject(new Error("Passwords do not match"));
                  }

                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input.Password
              placeholder={
                isEditMode
                  ? "Leave blank if not changing password"
                  : "Confirm password"
              }
            />
          </Form.Item>

          {/* Phone Number */}
          <Form.Item
            name="phone_number"
            label="Phone Number"
            style={{ marginBottom: 0 }}
            rules={[
              { required: true, message: "Please enter your phone number" },
              {
                pattern: /^[0-9]{10,15}$/,
                message: "Enter a valid phone number (10-15 digits)",
              },
            ]}
          >
            <Input placeholder="Enter your phone number" />
          </Form.Item>

          {/* Address */}
          <Form.Item
            name="address"
            label="Address"
            style={{ marginBottom: 0 }}
            rules={[{ message: "Please enter your address" }]}
          >
            <Input.TextArea placeholder="Enter your address" />
          </Form.Item>

          {/* Role and Status */}
          <div className="flex flex-row justify-between items-center w-full gap-4">
            {/* Role on the left */}
            <Form.Item
              name="role"
              label="Role"
              className="w-1/2"
              style={{ marginBottom: 0 }}
              rules={[{ required: true, message: "Please select a role" }]}
            >
              <Select
                placeholder="Select role"
                value={selectedRole}
                onChange={(value) => {
                  setSelectedRole(value);
                  form.setFieldValue("role", value);
                }}
                // showSearch
                // optionFilterProp="children"
                // filterOption={(input, option) =>
                //   (option?.children as unknown as string)
                //     ?.toLowerCase()
                //     .includes(input.toLowerCase())
                // }
              >
                {ROLE_OPTIONS.map((role) => (
                  <Select.Option key={role.value} value={role.value}>
                    {role.label}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            {/* Active Switch on the right */}
            <Form.Item
              name="status"
              label="Status"
              className="w-1/2"
              valuePropName="checked"
              style={{ marginBottom: 0 }}
              // initialValue={true}
            >
              <Switch
                checkedChildren="Active"
                unCheckedChildren="Inactive"
                defaultChecked={true}
              />
            </Form.Item>
          </div>
        </div>
      </Form>
    </Drawer>
  );
};
