import { Button, Input, Select } from "antd";
import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  GET_BROCHURE,
  GET_CLUSTER_DETAILS,
  GET_DISTRICT_DETAILS,
  GET_PARTNERS,
  GET_PROJECTS,
  GET_REPORTS,
  GET_ST3_URL,
  GET_SUCCESS_STORIES,
} from "../../utils/endpoints";
import styles from "./style.module.css";

interface FormDataType {
  title?: string;
  name?: string;
  description?: string;
  image?: string;
  pdf?: string;
  cluster_id?: string | number;
  district_id?: string | number;
}

const formTypeOptions = [
  { value: "", label: "Select ...", disabled: true },
  { value: "Reports", label: "Reports" },
  { value: "Success stories", label: "Success stories" },
  { value: "Brochures", label: "Brochures" },
  { value: "Porjects", label: "Porjects" },
  { value: "Partners", label: "Partners" },
];

const formDataInitialValues: FormDataType = {
  title: "",
  description: "",
  image: "",
  pdf: "",
};

const Forms = () => {
  const [formData, setFormData] = useState<FormDataType>(formDataInitialValues);
  const [formType, setFormType] = useState<string>("");
  const [clusters, setClusters] = useState<any>(null);
  const [districts, setDistricts] = useState<any>(null);
  const [loading, setLoading] = useState({
    clusters: false,
    districts: false,
    formSubmit: false,
  });

  const getClusters = async () => {
    setLoading((prev) => ({ ...prev, clusters: true }));
    try {
      const { data } = await axios.get(GET_CLUSTER_DETAILS);
      setClusters(data.data);
    } catch (err: any) {
      console.log("getClusters Error: ", err);
    } finally {
      setLoading((prev) => ({ ...prev, clusters: false }));
    }
  };

  const getDistricts = async () => {
    setLoading((prev) => ({ ...prev, districts: true }));
    try {
      const { data } = await axios.get(GET_DISTRICT_DETAILS);
      setDistricts(data.data);
    } catch (err: any) {
      console.log("getClusters Error: ", err);
    } finally {
      setLoading((prev) => ({ ...prev, districts: false }));
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    const formFile = new FormData();
    formFile.append("image", file || "", file?.name.replaceAll(/-/g, ""));
    console.log("file: ", file);
    const payload: any = [
      {
        file_name: file?.name,
        mime_type: file?.type,
      },
    ];
    try {
      const { data } = await axios.post(GET_ST3_URL, payload);
      if (data) {
        await axios.put(data.data[0].url, file);
      } else {
        throw new Error("Response not returned");
      }
      setFormData((prev) => ({
        ...prev,
        [e.target.name]: data.data[0].file_url,
      }));
    } catch (err: any) {
      console.log("err: ", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSelectChange = (value: string | number, name: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setLoading((prev) => ({ ...prev, formSubmit: true }));
    let url = "";
    const payload: FormDataType = formData;
    switch (formType) {
      case "Reports":
        url = GET_REPORTS;
        break;
      case "Success stories":
        url = GET_SUCCESS_STORIES;
        delete payload.cluster_id;
        delete payload.district_id;
        break;
      case "Brochures":
        url = GET_BROCHURE;
        break;
      case "Porjects":
        url = GET_PROJECTS;
        break;
      case "Partners":
        url = GET_PARTNERS;
        break;
    }

    try {
      await axios.post(url, payload);
      setFormData(formDataInitialValues);
    } catch (err: any) {
      console.log("Submit Error: ", err);
    } finally {
      setLoading((prev) => ({ ...prev, formSubmit: false }));
    }
  };

  useEffect(() => console.log("formData: ", formData), [formData]);

  useEffect(() => {
    if (
      formType === "Reports" ||
      formType === "Porjects" ||
      formType === "Partners"
    ) {
      getClusters();
      if (formType !== "Porjects" && formType !== "Partners") getDistricts();
    } else {
      setClusters(null);
      setDistricts(null);
    }
  }, [formType]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.formTypeWrapper}>
        <p>Select Form Type: </p>
        <Select
          onChange={(value) => setFormType(value)}
          options={formTypeOptions}
          value={formType}
          style={{ width: "500px" }}
        />
      </div>
      {formType && (
        <div className={styles.formWrapper}>
          <h1>Create {formType}</h1>
          {formType === "Partners" && (
            <React.Fragment>
              <div className={styles.inputWrapper}>
                <p>Name</p>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </React.Fragment>
          )}
          {formType !== "Partners" && (
            <div className={styles.inputWrapper}>
              <p>Title</p>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
              />
            </div>
          )}
          {formType !== "Brochures" && formType !== "Partners" && (
            <div className={styles.inputWrapper}>
              <p>Description</p>
              <Input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
          )}
          {(formType === "Reports" ||
            formType === "Porjects" ||
            formType === "Partners") && (
            <React.Fragment>
              <div className={styles.inputWrapper}>
                <p>Cluster</p>
                <Select
                  onChange={(value) => handleSelectChange(value, "cluster_id")}
                  value={formData.cluster_id}
                  loading={loading.clusters}
                >
                  {clusters &&
                    clusters.map((cluster: any) => (
                      <Select.Option key={cluster.id} value={cluster.id}>
                        {cluster.name}
                      </Select.Option>
                    ))}
                </Select>
              </div>
              {formType === "Reports" && (
                <div className={styles.inputWrapper}>
                  <p>District</p>
                  <Select
                    onChange={(value) =>
                      handleSelectChange(value, "district_id")
                    }
                    value={formData.district_id}
                    loading={loading.districts}
                  >
                    {districts &&
                      districts.map((district: any) => (
                        <Select.Option key={district.id} value={district.id}>
                          {district.name}
                        </Select.Option>
                      ))}
                  </Select>
                </div>
              )}
            </React.Fragment>
          )}
          {formType !== "Brochures" && (
            <div className={styles.inputWrapper}>
              <p>Select Image: </p>
              <Input type="file" name="image" onChange={handleUpload} />
            </div>
          )}
          {formType !== "Partners" && (
            <div className={styles.inputWrapper}>
              <p>PDF: </p>
              <Input type="file" name="pdf" onChange={handleUpload} />
            </div>
          )}
          <Button
            loading={loading.formSubmit}
            type="primary"
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </div>
      )}
    </div>
  );
};

export default Forms;
