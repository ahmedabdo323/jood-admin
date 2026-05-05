'use client';

import React, { useMemo, useState } from 'react';
import {
  Button,
  Card,
  Checkbox,
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Segmented,
  Space,
  Typography,
  Upload,
} from 'antd';
import type { FormInstance } from 'antd/es/form';
import { UploadOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';
import { useLocale } from '@/providers/locale-provider';
import type { ProductRow } from '@/lib/products-mock';

export type ProductLang = 'ar' | 'en' | 'fa';

export type ProductFormValues = {
  translations: Record<
    ProductLang,
    {
      product_name: string;
      title_on_platform: string;
      summary: string;
      details: string;
    }
  >;
  thumbnail_image?: UploadFile[];
  additional_images?: UploadFile[];
  show_on_home_page: boolean;
  hide_in_store: boolean;
  feature_product: boolean;
  price: number;
  stock_quantity: number;
  product_public_base: string;
  seo_title: string;
  seo_keywords: string;
  seo_description: string;
  custom_link: string;
};

const normFile = (e: { fileList?: UploadFile[] } | UploadFile[]) => {
  if (Array.isArray(e)) return e;
  return e?.fileList ?? [];
};

export function buildDefaultProductFormValues(): ProductFormValues {
  return {
    translations: {
      ar: { product_name: '', title_on_platform: '', summary: '', details: '' },
      en: { product_name: '', title_on_platform: '', summary: '', details: '' },
      fa: { product_name: '', title_on_platform: '', summary: '', details: '' },
    },
    thumbnail_image: [],
    additional_images: [],
    show_on_home_page: false,
    hide_in_store: false,
    feature_product: false,
    price: 0,
    stock_quantity: 0,
    product_public_base: 'https://2030.jood.fund/store/p/0',
    seo_title: '',
    seo_keywords: '',
    seo_description: '',
    custom_link: '',
  };
}

export function productRowToFormValues(product: ProductRow): ProductFormValues {
  const base = buildDefaultProductFormValues();
  return {
    ...base,
    translations: {
      ar: {
        product_name: product.name,
        title_on_platform: product.name,
        summary: '',
        details: '',
      },
      en: { product_name: '', title_on_platform: '', summary: '', details: '' },
      fa: { product_name: '', title_on_platform: '', summary: '', details: '' },
    },
    price: product.price,
    stock_quantity: product.stockCount,
  };
}

type ProductFormProps = {
  form?: FormInstance<ProductFormValues>;
  initialValues?: Partial<ProductFormValues>;
  onFinish: (values: ProductFormValues) => void | Promise<void>;
  /** i18n key for first card title */
  basicCardTitleKey?: string;
  submitLabelKey?: string;
};

export function ProductForm({
  form: formProp,
  initialValues,
  onFinish,
  basicCardTitleKey = 'products.form.sectionBasic',
  submitLabelKey = 'products.form.saveProduct',
}: ProductFormProps) {
  const { t } = useLocale();
  const [internalForm] = Form.useForm<ProductFormValues>();
  const form = formProp ?? internalForm;
  const [lang, setLang] = useState<ProductLang>('ar');

  const mergedInitial = useMemo(
    () => ({ ...buildDefaultProductFormValues(), ...initialValues }),
    [initialValues],
  );

  const productPublicBase = Form.useWatch('product_public_base', form);
  const customLink = Form.useWatch('custom_link', form);

  const previewUrl = useMemo(() => {
    const base = (productPublicBase || '').replace(/\/$/, '');
    const slug = customLink?.trim();
    if (!base) return '';
    if (!slug) return base;
    return `${base}/${slug.replace(/^\//, '')}`;
  }, [productPublicBase, customLink]);

  const langSegOptions = useMemo(
    () => [
      { label: t('products.form.lang.ar'), value: 'ar' as const },
      { label: t('products.form.lang.en'), value: 'en' as const },
      { label: t('products.form.lang.fa'), value: 'fa' as const },
    ],
    [t],
  );

  return (
    <Form<ProductFormValues>
      form={form}
      layout="vertical"
      scrollToFirstError
      initialValues={mergedInitial}
      onFinish={onFinish}
    >
      <Card title={t(basicCardTitleKey)} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div>
            <Typography.Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
              {t('products.form.lang.ar')} / {t('products.form.lang.en')} / {t('products.form.lang.fa')}
            </Typography.Text>
            <Segmented options={langSegOptions} value={lang} onChange={(v) => setLang(v as ProductLang)} />
          </div>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Form.Item
                label={t('products.form.thumbnail')}
                name="thumbnail_image"
                valuePropName="fileList"
                getValueFromEvent={normFile}
              >
                <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
                  <div>
                    <UploadOutlined />
                    <div style={{ marginTop: 8 }}>{t('products.form.upload')}</div>
                  </div>
                </Upload>
              </Form.Item>
            </Col>
            <Col xs={24} md={16}>
              <Form.Item
                label={t('products.form.productName')}
                name={['translations', lang, 'product_name']}
                rules={lang === 'ar' ? [{ required: true, message: t('projects.create.fieldRequired') }] : []}
              >
                <Input />
              </Form.Item>
              <Form.Item
                label={t('products.form.titleOnPlatform')}
                name={['translations', lang, 'title_on_platform']}
                rules={lang === 'ar' ? [{ required: true, message: t('projects.create.fieldRequired') }] : []}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label={t('products.form.summary')} name={['translations', lang, 'summary']}>
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item label={t('products.form.details')} name={['translations', lang, 'details']}>
            <Input.TextArea rows={8} placeholder={t('products.form.detailsPlaceholder')} />
          </Form.Item>
        </Space>
      </Card>

      <Card title={t('products.form.sectionData')} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Form.Item name="show_on_home_page" valuePropName="checked" style={{ marginBottom: 0 }}>
            <Checkbox>{t('products.form.showOnHomePage')}</Checkbox>
          </Form.Item>
          <Form.Item name="hide_in_store" valuePropName="checked" style={{ marginBottom: 0 }}>
            <Checkbox>{t('products.form.hideInStore')}</Checkbox>
          </Form.Item>
          <Form.Item name="feature_product" valuePropName="checked" style={{ marginBottom: 0 }}>
            <Checkbox>{t('products.form.featureProduct')}</Checkbox>
          </Form.Item>
          <Form.Item
            label={t('products.form.additionalImages')}
            name="additional_images"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            extra={t('products.form.chooseFiles')}
          >
            <Upload multiple listType="picture-card" beforeUpload={() => false}>
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>{t('products.form.upload')}</div>
              </div>
            </Upload>
          </Form.Item>
        </Space>
      </Card>

      <Card title={t('products.form.sectionSettings')} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Form.Item
              label={t('products.form.price')}
              name="price"
              rules={[{ required: true, message: t('projects.create.fieldRequired') }]}
            >
              <InputNumber min={0} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label={t('products.form.stock')}
              name="stock_quantity"
              rules={[{ required: true, message: t('projects.create.fieldRequired') }]}
            >
              <InputNumber min={0} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      <Card title={t('products.form.sectionSeo')} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Form.Item label={t('products.form.seoTitle')} name="seo_title">
          <Input />
        </Form.Item>
        <Form.Item label={t('products.form.seoKeywords')} name="seo_keywords" extra={t('products.form.seoKeywordsHint')}>
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item label={t('products.form.seoDescription')} name="seo_description">
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item label={t('products.form.customLink')} name="custom_link">
          <Input placeholder={t('products.form.slugPlaceholder')} />
        </Form.Item>
        {previewUrl ? (
          <Typography.Paragraph type="secondary" style={{ marginTop: -8 }}>
            {t('products.form.linkPreview')}: <Typography.Text code>{previewUrl}</Typography.Text>
          </Typography.Paragraph>
        ) : null}
      </Card>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button type="primary" htmlType="submit" size="large">
          {t(submitLabelKey)}
        </Button>
      </div>
    </Form>
  );
}
