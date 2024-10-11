import React, { useEffect, useState } from "react";
import {
  Button,
  DatePicker,
  DatePickerProps,
  Empty,
  Input,
  message,
} from "antd";
import styles from "./style.module.css";
import TextOverlayCard from "../../../components/cards/TextOverlayCard";
import ImageTitleDescCard from "../../../components/cards/ImageTitleDescCard";
import {
  ReportFilterType,
  ReportsPageContentProps,
  ResponseDataType,
} from "../../../types/reports";
import axios from "axios";
import { GET_PROGRAMS, GET_REPORTS, GET_SUCCESS_STORIES } from "../../../utils/endpoints";
import { RootState, useAppSelector } from "../../../redux/store";
import RequestLoader from "../../../components/loader/RequestLoader";
import ImagePreviewCard from "../../../components/cards/ImagePreviewCard";
import agriIrritation from '../../../assets/wireframe/chhindwaraReportImages/Agri_irrigation_Map.jpg';
import forestArea from '../../../assets/wireframe/chhindwaraReportImages/Forest_areas_Map.jpg';
import lulcMap from '../../../assets/wireframe/chhindwaraReportImages/LULC_Map.jpg';
import soilTypeMap from '../../../assets/wireframe/chhindwaraReportImages/Soil-Type_Map.jpg';
import streamMap from '../../../assets/wireframe/chhindwaraReportImages/Streams_Map.jpg';
import villageNap from '../../../assets/wireframe/chhindwaraReportImages/Villages Map.jpg';

const chhindwaraImageList: string[] = [
  agriIrritation, forestArea, lulcMap,
  soilTypeMap, streamMap, villageNap
]

const ReportsPageContent = ({ source }: ReportsPageContentProps) => {
  const district: any = useAppSelector((state: RootState) => state.district);

  const [limit, setLimit] = useState<{
    reports: number | string;
    storeis: number | string;
    programs: number | string
  }>({
    reports: 3,
    storeis: 3,
    programs: 3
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
  const [programs, setPrograms] = useState<ResponseDataType>({
    loading: false,
    data: null,
    total: 0
  });
  const [filter, setFilter] = useState<ReportFilterType>({ year: null, name: "" });

  const getReports = async () => {
    const clusterId = district.name === "Chindwara" ? 3 : 2;
    setReports((prev) => ({ ...prev, loading: true }));
    let url = `${GET_REPORTS}?limit=${limit.reports}`;
    if (source === "Reports") url += `&cluster_id=${clusterId}`;
    Object.entries(filter).forEach((elem: [string, string]) => {
      if (elem[1]?.length) url += `&${elem[0]}=${elem[1]}`;
    })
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
  const getPrograms = async () => {
    setPrograms((prev) => ({ ...prev, loading: true }));
    try {
      const { data } = await axios.get(`${GET_PROGRAMS}?limit=${limit.programs}`);
      setPrograms((prev) => ({
        ...prev,
        data: data.data,
        total: data.total
      }));
    } catch (err) {
      console.log(err);
    } finally {
      setPrograms((prev) => ({ ...prev, loading: false }));
    }
  };

  const onSearch = (value: string) => setFilter({ ...filter, name: value });
  const onChange: DatePickerProps["onChange"] = (_, dateString) => setFilter((prev) => ({ ...prev, year: dateString }));

  const handleCardClick = (pdf: string) => {
    if (!pdf) return message.error("No pdf found!");
    window.open(pdf, "_blank");
  };

  const handleShowMore = (type: "reports" | "stories" | "programs") => {
    if (type === "reports")
      setLimit((prev) => ({ ...prev, reports: Number(prev.reports) + 3 }));
    if (type === "stories")
      setLimit((prev) => ({ ...prev, storeis: Number(prev.storeis) + 3 }));
    if (type === "programs")
      setLimit((prev) => ({ ...prev, programs: Number(prev.programs) + 3 }));
  };

  useEffect(() => {
    getReports();
  }, [limit.reports, filter]);

  useEffect(() => {
    source === "Resources" && getSuccessStories();
  }, [limit.storeis]);

  useEffect(() => {
    source === "Resources" && getPrograms();
  }, [limit.storeis]);

  return (
    <React.Fragment>
      <div className={styles.titleWrapper}>
        <h4>Total {reports.total || 0} Reports</h4>
        <div className={styles.filtersWrapper}>
          <Input.Search placeholder="Search" onSearch={onSearch} allowClear />
          <DatePicker
            onChange={onChange}
            style={{ width: "250px" }}
            picker="year"
            allowClear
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
              onClick={() => handleCardClick(report.pdf)}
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
            disabled={Number(reports.total) <= Number(limit.reports)}
          >
            Show more
          </Button>
        </div>
      ) : null}
      {(district.name === "Chindwara" || (district.name !== "Chindwara" && source === "Resources")) && (
        <>
          <section className={styles.cardsSection}>
            <div className={styles.titleWrapper}>
              <h4>GIS mapping</h4>
            </div>
          </section>
          <section className={styles.sectionIframe}>
            <iframe src="https://rplc.farmsio.com/public" title="MRV Dashboard" />
          </section>
        </>
      )
      }

      {
        source === "Resources" && (
          <section className={styles.successStories}>
            <h3 className={styles.sectionHeading}>Success Stories</h3>
            <div className={styles.successStoriesCardsWrapper}>
              {successStories.data?.length ? (
                successStories.data.map((story: any) => (
                  <TextOverlayCard
                    key={story.id}
                    imgUrl={story.image}
                    title={story.title}
                    description={story.description}
                    onClick={() => handleCardClick(story.pdf)}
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
                    Number(successStories?.total || 0) <= Number(limit.storeis)
                  }
                >
                  Show more
                </Button>
              </div>
            ) : null}
          </section>
        )
      }
      {
        source === "Resources" && (
          <section className={styles.successStories}>
            <h3 className={styles.sectionHeading}>Program Documents</h3>
            <div className={styles.successStoriesCardsWrapper}>
              {programs.data?.length ? (
                programs.data.map((program: any, index: number) => (
                  <ImagePreviewCard
                    key={index}
                    url={program.image}
                  />
                ))
              ) : programs.loading ? (
                <RequestLoader />
              ) : (
                <Empty />
              )}
            </div>
            {programs.data?.length ? (
              <div className={styles.successStoriesCardsBtnWrapper}>
                <Button
                  onClick={() => handleShowMore("stories")}
                  disabled={
                    Number(programs?.total || 0) <= Number(limit.programs)
                  }
                >
                  Show more
                </Button>
              </div>
            ) : null}
          </section>
        )
      }

    </React.Fragment >
  );
};

export default ReportsPageContent;
