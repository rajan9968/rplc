import React, { useEffect, useState } from "react";
import { Button, DatePicker, DatePickerProps } from "antd";
import styles from "./style.module.css";
import CommonTable from "../../../components/tables/CommonTable";
import TabContent from "../../../components/TabContent/TabContent";
import { OutcomesTableDataTypes } from "../../../types/table";
import { ColumnsType } from "antd/es/table";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { ResponseDataType } from "../../../types/reports";
import axios from "axios";
import { GET_INDICATOR_CSV, GET_OUTCOMES } from "../../../utils/endpoints";
import { downloadCSV } from "../../../utils/helpers";

const Outcomes = () => {
  const district: any = useSelector((state: RootState) => state.district)
  const [outcome, setOutcome] = useState<ResponseDataType>({
    loading: false,
    data: []
  });
  const [data, setData] = useState<OutcomesTableDataTypes[]>([]);
  const [columns, setColumns] = useState([
    {
      title: "S.No",
      dataIndex: "serialNo",
      key: "serialno",
    },
    {
      title: "Indicator",
      dataIndex: "indicator",
      key: "indicator",
    },
    {
      title: "Unit",
      dataIndex: "unit",
      key: "unit",
      width: 100,
    },
    {
      title: "Progress",
      children: [],
    },
    {
      title: "Achievement",
      dataIndex: "achievement",
      key: "achievement",
    },
    {
      title: "Total KIP's Target",
      dataIndex: "total",
      key: "total",
    },
  ]);

  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  const getOutcomes = async () => {
    setOutcome(prev => ({ ...prev, loading: true }));
    const clusterId = district.name === "Chindwara" ? "3" : "2";
    try {
      const { data } = await axios.get(`${GET_OUTCOMES}?clusterId=${clusterId}&types=1`);
      setOutcome(prev => ({ ...prev, data: data?.data }));
    } catch (error) {
      throw (error);
    } finally {
      setOutcome(prev => ({ ...prev, loading: false }));
    }
  }
  const downloadCsv = async () => {
    const clusterId = district.name === "Chindwara" ? "3" : "2";
    const filename = (district.name === "Chindwara" ? "Chhindwara" : "Western MP") + " Outcome";
    try {
      const { data } = await axios.get(GET_INDICATOR_CSV + `?clusterId=${clusterId}&types=1`);
      downloadCSV(data, filename);
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getOutcomes();
  }, []);


  useEffect(() => {
    if (outcome.data.length > 0) {
      const yearindex: number = columns.findIndex(elem => elem.title === "Progress");
      const yearObj: any = { ...columns[yearindex] };

      for (let outKey in outcome.data[0]) {
        if (/progress_/.test(outKey)) {
          yearObj?.children.push({
            title: outKey.split("_")[1],
            dataIndex: outKey,
            key: outKey,
            width: 100,
          });
        }
      }
      columns[yearindex] = yearObj;
      setColumns(columns);
      let indiData: any[] = [];
      outcome.data?.map((elem: any, index: number) => {
        let preogessYears = {};
        yearObj.children.forEach((child: typeof yearObj) => {
          preogessYears = { ...preogessYears, [child['key']]: elem[child['key']] };
        });
        indiData.push({
          key: index,
          serialNo: index + 1,
          indicator: elem?.name,
          unit: elem?.unit,
          achievement: elem?.achievement,
          total: elem?.target,
          ...preogessYears
        });
      });

      setData(indiData);

    }
  }, [outcome.data]);

  return (
    <TabContent>
      <div className={styles.headerWrapper}>
        {/* <DatePicker onChange={onChange} picker="year" /> */}
        <Button shape="round" className={styles.downloadBtn} onClick={downloadCsv}>
          Download
        </Button>
      </div>
      <CommonTable columns={columns} data={data} />
    </TabContent>
  );
};

export default Outcomes;
