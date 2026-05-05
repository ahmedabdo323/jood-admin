"use client";

import React, { useState } from "react";
import {
  App,
  Button,
  Form,
  Input,
  Radio,
  Space,
  Typography,
  Upload,
} from "antd";
import { SettingOutlined, UploadOutlined } from "@ant-design/icons";
import { useLocale } from "@/providers/locale-provider";

export function HomePageElementsForm() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [videoUrl, setVideoUrl] = useState(
    "https://www.youtube.com/watch?v=JA-Vr3pcTp0&pp=ygUb2KfZhNi02YLZitixYog2KfZhNiI2K_Zgtip",
  );
  const [imageUrl, setImageUrl] = useState("https://2030.jood.fund/");
  const [projectDisplay, setProjectDisplay] = useState<"slider" | "sequence">(
    "slider",
  );
  const [projectDuration, setProjectDuration] = useState("7");
  const [sliderMode, setSliderMode] = useState<"auto" | "manual">("auto");
  const [sliderDuration, setSliderDuration] = useState("4");

  return (
    <Form layout="vertical">
      <Space
        direction="vertical"
        size={24}
        style={{
          width: "100%",
          borderTop: "1px solid #f0f0f0",
          paddingTop: 20,
        }}
      >
        <div>
          <Typography.Title
            level={5}
            style={{ color: "#13b8bc", marginTop: 0 }}
          >
            <SettingOutlined style={{ marginInlineEnd: 8 }} />
            {t("homeElements.sections.media")}
          </Typography.Title>

          <Form.Item
            label={t("homeElements.fields.videoUrl")}
            style={{ marginBottom: 14 }}
          >
            <Input
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
            />
          </Form.Item>

          <Form.Item
            label={t("homeElements.fields.image")}
            style={{ marginBottom: 8 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <img
                alt={t("homeElements.fields.image")}
                src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=120&q=80&auto=format&fit=crop"
                style={{
                  width: 60,
                  height: 42,
                  objectFit: "cover",
                  borderRadius: 6,
                }}
              />
              <Button
                onClick={() => message.info(t("settings.comingSoon"))}
                danger
              >
                {t("homeElements.actions.delete")}
              </Button>
              <Upload
                beforeUpload={() => false}
                maxCount={1}
                showUploadList={false}
              >
                <Button icon={<UploadOutlined />}>
                  {t("settings.general.upload")}
                </Button>
              </Upload>
              <Typography.Text type="danger">
                {t("homeElements.imageHint")}
              </Typography.Text>
            </div>
          </Form.Item>

          <Form.Item
            label={t("homeElements.fields.imageUrl")}
            style={{ marginBottom: 0 }}
          >
            <Input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </Form.Item>
        </div>

        <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 20 }}>
          <Typography.Title
            level={5}
            style={{ color: "#13b8bc", marginTop: 0 }}
          >
            <SettingOutlined style={{ marginInlineEnd: 8 }} />
            {t("homeElements.sections.mainProjects")}
          </Typography.Title>

          <Form.Item
            label={t("homeElements.fields.projectsDisplay")}
            style={{ marginBottom: 12 }}
          >
            <Radio.Group
              value={projectDisplay}
              onChange={(e) => setProjectDisplay(e.target.value)}
              options={[
                { value: "slider", label: t("homeElements.options.slider") },
                {
                  value: "sequence",
                  label: t("homeElements.options.sequence"),
                },
              ]}
            />
          </Form.Item>

          <Form.Item
            label={t("homeElements.fields.projectsDuration")}
            style={{ marginBottom: 0 }}
          >
            <Input
              value={projectDuration}
              onChange={(e) =>
                setProjectDuration(e.target.value.replace(/[^\d]/g, ""))
              }
            />
          </Form.Item>
        </div>

        <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 20 }}>
          <Typography.Title
            level={5}
            style={{ color: "#13b8bc", marginTop: 0 }}
          >
            <SettingOutlined style={{ marginInlineEnd: 8 }} />
            {t("homeElements.sections.mainSlider")}
          </Typography.Title>

          <Form.Item
            label={t("homeElements.fields.sliderTransition")}
            style={{ marginBottom: 12 }}
          >
            <Radio.Group
              value={sliderMode}
              onChange={(e) => setSliderMode(e.target.value)}
              options={[
                { value: "auto", label: t("homeElements.options.auto") },
                { value: "manual", label: t("homeElements.options.manual") },
              ]}
            />
          </Form.Item>

          <Form.Item
            label={t("homeElements.fields.sliderDuration")}
            style={{ marginBottom: 0 }}
          >
            <Input
              value={sliderDuration}
              onChange={(e) =>
                setSliderDuration(e.target.value.replace(/[^\d]/g, ""))
              }
            />
          </Form.Item>
        </div>

        <Button
          type="primary"
          size="large"
          style={{ borderRadius: 999, minWidth: 112 }}
          onClick={() => message.success(t("settings.general.saved"))}
        >
          {t("common.save")}
        </Button>
      </Space>
    </Form>
  );
}
