"use client";

import React from "react";
import { App, Button, Card, Col, Form, Input, Row, Space } from "antd";
import { CodeOutlined, DeleteOutlined, LinkOutlined } from "@ant-design/icons";
import { PageBreadcrumb } from "@/components/layout";
import { SettingsSectionNav, SettingsStoreAside } from "@/components/settings";
import { SecondaryActionButton } from "@/components/table";
import { useLocale } from "@/providers/locale-provider";

const { TextArea } = Input;

const initialValues = {
  googleAnalyticsId: "G-XXXXXXXXXX",
  chatCode: `<!--Start of Tawk.to Script-->
<script type="text/javascript">
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;s1.src='https://embed.tawk.to/YOUR_ID/default';
s1.charset='UTF-8';s1.setAttribute('crossorigin','*');s0.parentNode.insertBefore(s1,s0);
})();
</script>`,
  whatsappScript: `(function () {
  var script = document.createElement("script");
  script.src = "https://wati.io/integration/whatsapp-button.js";
  document.body.appendChild(script);
})();`,
  gtmHead: `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXX');</script>`,
  gtmBody: `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`,
  facebookPixelId: `!function(f,b,e,v,n,t,s){...}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');`,
  metaCapiToken: "",
  twitterWebsiteTag: `<!-- Twitter conversion tracking base code -->`,
  webEngageSdk: "",
  clarityProjectId: "",
  hotjarScriptHeader: `<!-- Hotjar Tracking Code -->`,
  snapchatPixelId: "c92de89a-0000-4000-8000-000000000000",
  tiktokPixelId: "CMD6VKBC77UCRFMBRIS0",
  tiktokCapiToken: "",
};

const codeAreaStyle: React.CSSProperties = {
  fontFamily: "ui-monospace, monospace",
  fontSize: 12,
};

export default function SettingsServiceIntegrationPage() {
  const { t } = useLocale();
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const onUtility = () => message.info(t("settings.comingSoon"));

  return (
    <div>
      <PageBreadcrumb
        title={t("settings.general.editTitle")}
        subtitle={t("settings.subtitle")}
        items={[{ label: t("settings.general.breadcrumbEdit") }]}
      />

      <Row gutter={[24, 24]}>
      <Col xs={24} lg={8} xl={7}>
          <SettingsStoreAside />
        </Col>
        <Col xs={24} lg={16} xl={17}>
          <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 24 } }}>
            <SettingsSectionNav active="integration" />
            <Form
              form={form}
              layout="vertical"
              initialValues={initialValues}
              onFinish={() => message.success(t("settings.general.saved"))}
              requiredMark={false}
            >
              <Form.Item
                name="googleAnalyticsId"
                label={t(
                  "settings.serviceIntegration.fields.googleAnalyticsId",
                )}
              >
                <Input />
              </Form.Item>

              <Form.Item
                name="chatCode"
                label={t("settings.serviceIntegration.fields.chatCode")}
              >
                <TextArea rows={6} style={codeAreaStyle} />
              </Form.Item>

              <Form.Item
                name="whatsappScript"
                label={t("settings.serviceIntegration.fields.whatsappScript")}
              >
                <TextArea rows={5} style={codeAreaStyle} />
              </Form.Item>

              <Form.Item
                name="gtmHead"
                label={t("settings.serviceIntegration.fields.gtmHead")}
              >
                <TextArea rows={5} style={codeAreaStyle} />
              </Form.Item>

              <Form.Item
                name="gtmBody"
                label={t("settings.serviceIntegration.fields.gtmBody")}
              >
                <TextArea rows={4} style={codeAreaStyle} />
              </Form.Item>

              <Form.Item
                label={t("settings.serviceIntegration.fields.facebookPixelId")}
              >
                <Space wrap style={{ width: "100%" }}>
                  <Form.Item name="facebookPixelId" noStyle>
                    <Input style={{ minWidth: 200, flex: 1 }} />
                  </Form.Item>
                  <SecondaryActionButton
                    htmlType="button"
                    icon={<CodeOutlined />}
                    onClick={onUtility}
                  >
                    {t("settings.serviceIntegration.extract")}
                  </SecondaryActionButton>
                </Space>
              </Form.Item>

              <Form.Item
                label={t(
                  "settings.serviceIntegration.fields.facebookCatalogLink",
                )}
              >
                <SecondaryActionButton
                  htmlType="button"
                  icon={<LinkOutlined />}
                  onClick={onUtility}
                >
                  {t("settings.serviceIntegration.requestCatalogLink")}
                </SecondaryActionButton>
              </Form.Item>

              <Form.Item
                name="metaCapiToken"
                label={t("settings.serviceIntegration.fields.metaCapiToken")}
              >
                <Input />
              </Form.Item>

              <Form.Item
                name="twitterWebsiteTag"
                label={t(
                  "settings.serviceIntegration.fields.twitterWebsiteTag",
                )}
              >
                <TextArea rows={5} style={codeAreaStyle} />
              </Form.Item>

              <Form.Item
                name="webEngageSdk"
                label={t("settings.serviceIntegration.fields.webEngageSdk")}
              >
                <Input
                  placeholder={t(
                    "settings.serviceIntegration.placeholder.webEngage",
                  )}
                />
              </Form.Item>

              <Form.Item
                name="clarityProjectId"
                label={t("settings.serviceIntegration.fields.clarityProjectId")}
              >
                <Input
                  placeholder={t(
                    "settings.serviceIntegration.placeholder.clarity",
                  )}
                />
              </Form.Item>

              <Form.Item
                name="hotjarScriptHeader"
                label={t(
                  "settings.serviceIntegration.fields.hotjarScriptHeader",
                )}
              >
                <TextArea rows={5} style={codeAreaStyle} />
              </Form.Item>

              <Form.Item
                label={t("settings.serviceIntegration.fields.snapchatPixelId")}
              >
                <Space wrap style={{ width: "100%" }}>
                  <Form.Item name="snapchatPixelId" noStyle>
                    <Input style={{ minWidth: 200, flex: 1 }} />
                  </Form.Item>
                  <SecondaryActionButton
                    htmlType="button"
                    icon={<CodeOutlined />}
                    onClick={onUtility}
                  >
                    {t("settings.serviceIntegration.extract")}
                  </SecondaryActionButton>
                  <Button
                    htmlType="button"
                    icon={<DeleteOutlined />}
                    style={{
                      borderColor: "#b2ebf2",
                      color: "#00838f",
                      background: "#e0f7fa",
                    }}
                    onClick={onUtility}
                    title={t("settings.serviceIntegration.snapDisconnect")}
                    aria-label={t("settings.serviceIntegration.snapDisconnect")}
                  />
                </Space>
              </Form.Item>

              <Form.Item
                label={t(
                  "settings.serviceIntegration.fields.snapchatCatalogLink",
                )}
              >
                <SecondaryActionButton
                  htmlType="button"
                  icon={<LinkOutlined />}
                  onClick={onUtility}
                >
                  {t("settings.serviceIntegration.requestCatalogLink")}
                </SecondaryActionButton>
              </Form.Item>

              <Form.Item
                name="tiktokPixelId"
                label={t("settings.serviceIntegration.fields.tiktokPixelId")}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label={t(
                  "settings.serviceIntegration.fields.tiktokCatalogLink",
                )}
              >
                <SecondaryActionButton
                  htmlType="button"
                  icon={<LinkOutlined />}
                  onClick={onUtility}
                >
                  {t("settings.serviceIntegration.requestCatalogLink")}
                </SecondaryActionButton>
              </Form.Item>

              <Form.Item
                name="tiktokCapiToken"
                label={t("settings.serviceIntegration.fields.tiktokCapiToken")}
              >
                <Input />
              </Form.Item>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: 32,
                }}
              >
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  style={{
                    borderRadius: 999,
                    minWidth: 140,
                    background: "#2563eb",
                    borderColor: "#2563eb",
                  }}
                >
                  {t("common.save")}
                </Button>
              </div>
            </Form>
          </Card>
        </Col>

      
      </Row>
    </div>
  );
}
