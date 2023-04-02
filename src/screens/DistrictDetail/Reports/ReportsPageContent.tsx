import React, { useEffect, useState } from "react";
import {
  Button,
  Collapse,
  DatePicker,
  DatePickerProps,
  Empty,
  Input,
} from "antd";
import styles from "./style.module.css";
import TextOverlayCard from "../../../components/cards/TextOverlayCard";
import ImageTitleDescCard from "../../../components/cards/ImageTitleDescCard";
import {
  ReportsPageContentProps,
  ResponseDataType,
} from "../../../types/reports";
import axios from "axios";
import { GET_REPORTS, GET_SUCCESS_STORIES } from "../../../utils/endpoints";
import { RootState, useAppSelector } from "../../../redux/store";
import RequestLoader from "../../../components/loader/RequestLoader";
import { useNavigate } from "react-router-dom";
import Footer from "../../../components/Footer";

const ReportsPageContent = ({ source }: ReportsPageContentProps) => {
  const district: any = useAppSelector((state: RootState) => state.district);
  const navigate = useNavigate();

  const [limit, setLimit] = useState<{
    reports: number | string;
    storeis: number | string;
  }>({
    reports: 3,
    storeis: 3,
  });
  const [reports, setReports] = useState<ResponseDataType>({
    loading: false,
    data: null,
    total: 0,
  });
  const [successStories, setSuccessStories] = useState<ResponseDataType>({
    loading: false,
    data: null,
    total: 0,
  });

  const getReports = async () => {
    const clusterId = district.name === "Chhindwara" ? 3 : 2;
    setReports((prev) => ({ ...prev, loading: true }));
    let url = `${GET_REPORTS}?limit=${limit.reports}`;
    if (source === "Reports") url += `&cluster_id=${clusterId}`;
    try {
      const { data } = await axios.get(url);
      setReports((prev) => ({ ...prev, data: data.data, total: data.total }));
    } catch (err) {
      console.log(err);
    } finally {
      setReports((prev) => ({ ...prev, loading: false }));
    }
  };

  const getSuccessStories = async () => {
    setSuccessStories((prev) => ({ ...prev, loading: true }));
    try {
      const { data } = await axios.get(
        `${GET_SUCCESS_STORIES}?limit=${limit.storeis}`
      );
      setSuccessStories((prev) => ({
        ...prev,
        data: data.data,
        total: data.total,
      }));
    } catch (err) {
      console.log(err);
    } finally {
      setSuccessStories((prev) => ({ ...prev, loading: false }));
    }
  };

  const onSearch = (value: string) => console.log(value);
  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  const handleCardClick = (pdf: string, title: string) =>
    navigate("/detail", { state: { pdf, title } });

  const handleShowMore = (type: "reports" | "stories") => {
    if (type === "reports")
      setLimit((prev) => ({ ...prev, reports: Number(prev.reports) + 3 }));
    if (type === "stories")
      setLimit((prev) => ({ ...prev, storeis: Number(prev.storeis) + 3 }));
  };

  useEffect(() => {
    getReports();
  }, [limit.reports]);

  useEffect(() => {
    source === "Resources" && getSuccessStories();
  }, [limit.storeis]);

  return (
    <React.Fragment>
      <div className={styles.titleWrapper}>
        <h4>Total {reports.total || 0} Reports</h4>
        <div className={styles.filtersWrapper}>
          <Input.Search placeholder="Search" onSearch={onSearch} />
          <DatePicker
            onChange={onChange}
            style={{ width: "250px" }}
            picker="year"
          />
        </div>
      </div>

      <section className={styles.cardsSection}>
        {reports.data?.length ? (
          reports.data.map((report: any) => (
            <ImageTitleDescCard
              key={report.id}
              imgUrl={report.image}
              title={report.title}
              description={report.description}
              onClick={() => handleCardClick(report.pdf, report.title)}
            />
          ))
        ) : reports.loading ? (
          <RequestLoader />
        ) : (
          <Empty />
        )}
      </section>
      {reports.data?.length ? (
        <div className={styles.successStoriesCardsBtnWrapper}>
          <Button
            onClick={() => handleShowMore("reports")}
            disabled={reports.data?.length <= Number(reports.total)}
          >
            Show more
          </Button>
        </div>
      ) : null}
      {source === "Resources" && (
        <section className={styles.successStories}>
          <Collapse expandIconPosition="end">
            <Collapse.Panel header="Success Stories" key="1">
              <div className={styles.successStoriesCardsWrapper}>
                {successStories.data?.length ? (
                  successStories.data.map((story: any) => (
                    <TextOverlayCard
                      key={story.id}
                      imgUrl={story.image}
                      title={story.title}
                      description={story.description}
                      onClick={() => handleCardClick(story.pdf, story.title)}
                    />
                  ))
                ) : successStories.loading ? (
                  <RequestLoader />
                ) : (
                  <Empty />
                )}
              </div>
              {successStories.data?.length ? (
                <div className={styles.successStoriesCardsBtnWrapper}>
                  <Button
                    onClick={() => handleShowMore("stories")}
                    disabled={
                      successStories.data?.length <=
                      (successStories?.total || 0)
                    }
                  >
                    Show more
                  </Button>
                </div>
              ) : null}
            </Collapse.Panel>
          </Collapse>
        </section>
      )}
    </React.Fragment>
  );
};

export default ReportsPageContent;
