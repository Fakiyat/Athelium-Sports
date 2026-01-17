import {
  DeleteOutlineRounded,
  EditAttributes,
  EditOutlined,
  ModeEdit,
  WidthFull,
} from "@mui/icons-material";
import { Venue } from "./types";
import { Button, Table, Tag } from "antd";
import { EditTwoTone } from "@ant-design/icons";
import { IconEdit, IconEditCircleOff } from "@tabler/icons-react";

interface Props {
  data: Venue[];
  onEdit: (venue: Venue) => void;
  onDelete: (id: string) => void;
  loading?: boolean;
}

export const VenueTable = ({
  data,
  onEdit,
  onDelete,
  loading = false,
}: Props) => {
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      id: "name",

      render: (_: string, record: Venue) => (
        <div className="max-w-[290px] overflow-hidden text-ellipsis">
          <span className="font-semibold">{record.name}</span>
          <p className="text-xs text-[#6B7280] ">{record.description}</p>
        </div>
      ),
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "loaction",
      id: "location",
      width: 200,
      ellipsis: true,
    },
    {
      title: "Timezone",
      dataIndex: "timezone",
      key: "timezone",
      id: "timezone",
      width: "20%",
      ellipsis: true,
    },
    {
      title: "Spaces",
      dataIndex: "spaces",
      key: "spaces",
      id: "spaces",
      width: "18%",
      render: (tags?: string[] | string) => {
        let safeTags: string[] = [];
        if (Array.isArray(tags)) {
          safeTags = tags;
        } else if (typeof tags === "string" && tags) {
          safeTags = [tags];
        }
        return (
          <div className="flex flex-wrap gap-1">
            {safeTags.slice(0, 2).map((tag) => (
              <Tag
                key={tag}
                color={
                  tag === "Football"
                    ? "green"
                    : tag === "Pickelball"
                    ? "blue"
                    : "red"
                }
              >
                {tag}
              </Tag>
            ))}
            {safeTags.length > 2 && (
              <Tag color="red">+ {safeTags.length - 2} more</Tag>
            )}
          </div>
        );
      },
    },
    {
      title: "Actions",
      id: "actions",
      key: "actions",
      width: "13%",
      render: (_: any, record: Venue) => (
        <div className="flex gap-2">
          <Button onClick={() => onEdit(record)}>
            <ModeEdit style={{ fontSize: "16px", color: "#0ACC00" }}></ModeEdit>
          </Button>
          <Button danger onClick={() => onDelete(record.key)}>
            <DeleteOutlineRounded
              style={{ fontSize: "16px" }}
            ></DeleteOutlineRounded>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="key"
      loading={loading}
      pagination={{
        position: ["bottomCenter"],
        defaultPageSize: 8,
        responsive: true,
        showSizeChanger: false,
        showQuickJumper: false,
        style: { marginTop: 10 },
        size: "default",
      }}
      sticky
      scroll={{ x: "max-content" }}
    />
  );
};
