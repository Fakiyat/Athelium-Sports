import { useEffect, useState } from "react";
import { CalendarEvent } from "./Calender2";
import { Button, Input, Modal, Select } from "antd";
import { SlotInfo } from "react-big-calendar";

interface EventModalProps {
  slot: SlotInfo | null;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
  onDelete?: () => void;
  initialEvent?: CalendarEvent | null;
}

const colorOptions = [
  { label: "Blue", value: "#3B82F6" },
  { label: "Green", value: "#10B981" },
  { label: "Red", value: "#EF4444" },
  { label: "Yellow", value: "#F59E0B" },
  { label: "Purple", value: "#8B5CF6" },
];

const EventModal: React.FC<EventModalProps> = ({
  slot,
  onClose,
  onSave,
  onDelete,
  initialEvent,
}) => {
  const isEditMode = !!initialEvent;
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(60);
  const [color, setColor] = useState("#3B82F6");

  useEffect(() => {
    if (isEditMode && initialEvent) {
      setTitle(initialEvent.title);
      setColor(initialEvent.color || "#3B82F6");
      const durationMinutes =
        (new Date(initialEvent.end).getTime() -
          new Date(initialEvent.start).getTime()) /
        60000;
      setDuration(durationMinutes);
    } else {
      setTitle("");
      setDuration(60);
      setColor("#3B82F6");
    }
  }, [initialEvent, isEditMode]);

  const handleSubmit = () => {
    const start = isEditMode
      ? new Date(initialEvent!.start)
      : new Date(slot?.start ?? new Date());
    const end = new Date(start.getTime() + duration * 60000);
    onSave({ ...initialEvent, title, start, end, color });
    onClose();
  };

  return (
    <Modal
      open={!!slot || isEditMode}
      onCancel={onClose}
      footer={null}
      title={isEditMode ? "Edit Event" : "Add Event"}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Title</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Duration (minutes)
          </label>
          <Input
            type="number"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Color</label>
          <Select
            value={color}
            onChange={(value) => setColor(value)}
            options={colorOptions}
            className="w-full"
          />
        </div>

        <div className="flex justify-between pt-4">
          {isEditMode && (
            <Button danger onClick={onDelete}>
              Delete
            </Button>
          )}
          <div className="flex gap-2 ml-auto">
            <Button onClick={onClose}>Cancel</Button>
            <Button
              type="primary"
              onClick={handleSubmit}
              disabled={!title.trim()}
            >
              {isEditMode ? "Update" : "Save"}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default EventModal;
