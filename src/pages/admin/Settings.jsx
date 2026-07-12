import { useState } from "react";
import SettingRow from "../../components/admin/SettingRow";
import Toggle from "../../components/admin/Toggle";
import SettingSelect from "../../components/admin/SettingSelect";
import PageHeader from "../../components/admin/PageHeader";

export default function SettingsControls() {
  const [autoVerify, setAutoVerify] = useState(false);
  const [defaultRisk, setDefaultRisk] = useState("Medium");
  const [autoFlagDuplicates, setAutoFlagDuplicates] = useState(true);

  const [allowAnonymous, setAllowAnonymous] = useState(false);
  const [dataRetention, setDataRetention] = useState("12 Months");
  const [publicFeed, setPublicFeed] = useState(true);

  return (
    <div className="flex-1 bg-gray-50 p-4 sm:p-6 lg:p-8 min-w-0 min-h-screen">
      <PageHeader
        title="Settings & Controls"
        subtitle="System-wide configuration"
      />

      <div className="flex flex-col gap-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Verification &amp; Risk
          </h2>

          <SettingRow
            title="Auto-verify trusted reporters"
            description="Skip manual review for reporters with 10+ verified reports"
          >
            <Toggle checked={autoVerify} onChange={setAutoVerify} />
          </SettingRow>

          <SettingRow
            title="Default risk level for new reports"
            description="Applied until an admin reclassifies"
          >
            <SettingSelect
              value={defaultRisk}
              onChange={setDefaultRisk}
              options={["Low", "Medium", "High"]}
            />
          </SettingRow>

          <SettingRow
            title="Auto-flag duplicate location reports"
            description="Flag reports within 100m and 10 minutes of another report"
          >
            <Toggle
              checked={autoFlagDuplicates}
              onChange={setAutoFlagDuplicates}
            />
          </SettingRow>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Data &amp; access
          </h2>

          <SettingRow
            title="Allow anonymous reporting"
            description="Users may submit without identifying themselves"
          >
            <Toggle checked={allowAnonymous} onChange={setAllowAnonymous} />
          </SettingRow>

          <SettingRow
            title="Report data retention"
            description="How long resolved reports are stored"
          >
            <SettingSelect
              value={dataRetention}
              onChange={setDataRetention}
              options={["3 Months", "6 Months", "12 Months", "24 Months"]}
            />
          </SettingRow>

          <SettingRow
            title="Public transparency feed"
            description="Show verified reports on the public web map"
          >
            <Toggle checked={publicFeed} onChange={setPublicFeed} />
          </SettingRow>
        </div>
      </div>
    </div>
  );
}
