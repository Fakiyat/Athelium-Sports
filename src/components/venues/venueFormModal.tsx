import { Button, Divider, Drawer, Form, Input, message, Select } from "antd";
import { Venue } from "./types";
import { CloseOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (newVenue: Venue) => void;
  onUpdate: (id: string, updatedVenue: Venue) => void;
  initialValues?: Venue | null; // Optional for editing existing venue
}

export const VenueFormModal = ({
  open,
  onClose,
  onSubmit,
  onUpdate,
  initialValues,
}: Props) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEditing = !!initialValues;

  const handleFinish = async (values: Venue) => {
    setLoading(true);

    try {
      if (isEditing && initialValues?.key) {
        const updatedVenue = { ...values };
        onUpdate(initialValues?.key, updatedVenue);
        message.success("Venue Updated Successfully");
      } else {
        onSubmit(values);
        message.success("Venue Added Successfully");
      }
      // Reset form fields after submission
      form.resetFields();
      onClose();
    } catch (err) {
      message.error("An error occurred while saving the venue");
    } finally {
      setLoading(false);
    }
  };

  // This field is for reset the input in the drawer
  const handleDrawerClose = () => {
    form.resetFields();
    onClose();
  };

  // For edding form
  useEffect(() => {
    if (open) {
      if (initialValues) {
        const editingValues = { ...initialValues };
        form.setFieldsValue(editingValues);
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
            {isEditing ? "Edit Venue" : "New Venue"}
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
      id="New Venue"
      placement="right"
      onClose={handleDrawerClose}
      open={open}
      maskClosable={false}
      width={550}
      closeIcon={false}
      styles={{
        wrapper: {
          margin: "14px",
          borderRadius: "20px", // <-- rounded corners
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
          ></Button>
          <Button
            type="primary"
            block
            onClick={() => form.submit()}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-2 rounded"
            // ensures submit works from footer
          >
            {isEditing ? "Update Venue" : "Add Venue"}
          </Button>
        </div>
      }
    >
      <Form
        id="venue-form"
        layout="vertical"
        form={form}
        onFinish={handleFinish}
        size="middle"
        initialValues={{
          timezone: initialValues?.timezone || "",
          name: initialValues?.name || "",
          description: initialValues?.description || "",
          location: initialValues?.location || "",
          granularity: "30 minutes",
          culture: "Kashmiri",
          firstDay: "Sunday",
          currency: "INR",
          spaces: initialValues?.spaces || [],
        }}
      >
        <div className="flex flex-col gap-[16]" style={{ height: "910px" }}>
          {/*Name section */}
          <Form.Item
            name="name"
            id="name"
            label="Venue name"
            style={{ marginBottom: 0 }}
            rules={[{ required: true, message: "Please enter the venue name" }]}
          >
            <Input placeholder="Enter venue name" />
          </Form.Item>
          {/*Description section */}
          <Form.Item
            name="description"
            id="description"
            label="Venue description"
            style={{ marginBottom: 0 }}
            rules={[
              { required: true, message: "Please enter the venue description" },
            ]}
          >
            <Input.TextArea rows={4} placeholder="Enter venue description" />
          </Form.Item>
          {/* Location section */}
          <Form.Item
            name="location"
            id="location"
            label="Location"
            style={{ marginBottom: 0 }}
            rules={[
              { required: true, message: "Please enter the venue location" },
            ]}
          >
            <Input placeholder="Select a location" />
          </Form.Item>
          {/*Spaces */}
          <Form.Item name="spaces" label="Spaces" id="spaces">
            <Select>
              <Select.Option key="Football" value="Football">
                Football
              </Select.Option>
              <Select.Option key="Pickelball" value="Pickelball">
                Pickelball
              </Select.Option>
              <Select.Option key="Circket" value="Circket">
                Circket
              </Select.Option>
            </Select>
          </Form.Item>
          {/* Divider  */}
          <Divider
            orientation="left"
            plain
            style={{
              margin: "0 auto  ",
              gap: "7px",
              color: "#000",
              fontWeight: "regular",
              fontSize: "14px",
              lineHeight: "24px",
              borderColor: "#E5E5E5",
            }}
          >
            Regional Settings
          </Divider>
          {/* Timezone section */}
          <div className=" grid grid-cols-2 gap-[8] ">
            <Form.Item
              name="timezone"
              id="timezone"
              label="Timezone"
              style={{ marginBottom: 0 }}
            >
              <Select>
                <Select.Option value="Asia/Kolkata" key="Asia/Kolkata">
                  UTC +5:30 - Asia/Kolkata
                </Select.Option>
                <Select.Option key="UTC" value="UTC">
                  UTC
                </Select.Option>
                <Select.Option
                  key="Asia/Jammu & Kashmir"
                  value="Asia/Jammu & Kashmir"
                >
                  UTC +3:20 - Asia/Jammu & Kashmir
                </Select.Option>
              </Select>
            </Form.Item>
            {/*Time Granularity */}
            <Form.Item
              name="granularity"
              id="granularity"
              label="Time granularity"
              style={{ marginBottom: 0 }}
            >
              <Select>
                <Select.Option key="15 minutes" value="15 minutes">
                  15 minutes
                </Select.Option>
                <Select.Option key="30 minutes" value="30 minutes">
                  30 minutes
                </Select.Option>
                <Select.Option key="45 minutes" value="45 minutes">
                  45 minutes
                </Select.Option>
                <Select.Option key="60 minutes" value="60 minutes">
                  60 minutes
                </Select.Option>
                <Select.Option key="75 minutes" value="75 minutes">
                  75 minutes
                </Select.Option>
              </Select>
            </Form.Item>

            {/*Culture */}
            <Form.Item
              name="culture"
              id="culture"
              label="Culture"
              style={{ marginBottom: 0 }}
            >
              <Select>
                <Select.Option key="Kashmiri" value="Kashmiri">
                  Kashmiri
                </Select.Option>
                <Select.Option key="English" value="English">
                  English
                </Select.Option>
              </Select>
            </Form.Item>

            {/*First day of week */}
            <Form.Item
              name="firstDay"
              id="firstDay"
              label="First day of week"
              style={{ marginBottom: 0 }}
            >
              <Select>
                <Select.Option key="Sunday" value="Sunday">
                  Sunday
                </Select.Option>
                <Select.Option key="Monday" value="Monday">
                  Monday
                </Select.Option>
              </Select>
            </Form.Item>
            {/*Currency */}
            <Form.Item
              name="currency"
              label="Currency"
              id="currency"
              className="col-span-2"
            >
              <Select>
                <Select.Option key="INR" value="INR">
                  INR - Indian Rupee
                </Select.Option>
                <Select.Option key="USD" value="USD">
                  USD - US Dollar
                </Select.Option>
              </Select>
            </Form.Item>
          </div>
        </div>
      </Form>
    </Drawer>
  );
};
