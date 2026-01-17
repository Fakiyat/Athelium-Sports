import { CheckCircleTwoTone, CloseCircleOutlined } from "@ant-design/icons";

interface RequirementProps {
  lengthValid: boolean;
  caseValid: boolean;
  numberValid: boolean;
}

const RequirementItems = ({
  valid,
  text,
}: {
  valid: boolean;
  text: string;
}) => (
  <div className="flex items-center text-sm space-x-2">
    {valid ? (
      <CheckCircleTwoTone twoToneColor={"#52c41a"} />
    ) : (
      <CloseCircleOutlined className="text-red-500" />
    )}
    <span className={valid ? "text-black" : "text-gray-400"}>{text}</span>
  </div>
);

function PasswordRequirements({
  lengthValid,
  caseValid,
  numberValid,
}: RequirementProps) {
  return (
    <div className="space-y-1 mb-4 mt-2">
      <RequirementItems
        valid={lengthValid}
        text="Contains at least 8 characters"
      />
      <RequirementItems
        valid={caseValid}
        text="Contains both lower (a-z) and upper (A-Z) case characters"
      />
      <RequirementItems
        valid={numberValid}
        text="Conains at least one digit (0-9)"
      />
    </div>
  );
}
export default PasswordRequirements;
