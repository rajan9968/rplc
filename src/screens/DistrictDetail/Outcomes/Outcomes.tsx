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
import Marquee from "../../../components/marquee";

const getKeys = (elem: any) => {
  return {
    key: Math.random(),
    indicator: elem.name,
    baseline: elem.baseline,
    endline: elem.endline,
    midline: elem.midline,
    targets: elem.targets,
  }
}
const columns = [
  {
    title: "S.No",
    dataIndex: "serialNo",
    key: "serialno",
    width: 100
  },
  {
    title: "Indicator",
    dataIndex: "indicator",
    key: "indicator",
    width: 450
  },
  {
    title: "Baseline",
    dataIndex: "baseline",
    key: "baseline",
  },
  {
    title: "Midline",
    dataIndex: "midline",
    key: "midline",
  },
  {
    title: "Endline",
    dataIndex: "endline",
    key: "endline",
  },
  {
    title: "Targets",
    dataIndex: "targets",
    key: "targets",
  }
];

const Outcomes = () => {
  const district: any = useSelector((state: RootState) => state.district)
  const [outcome, setOutcome] = useState<ResponseDataType>({
    loading: false,
    data: []
  });
  const [data, setData] = useState<OutcomesTableDataTypes[]>([]);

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
      const createChildren = (item: any, index: number) => {
        const childsArray = item.map((children: any, i: number) => {
          if ("subIndicators" in children) {
            return {
              ...getKeys(children),
              serialNo: `${index}.${i + 1}`,
              ...("subIndicators" in children) && { children: createChildren(children.subIndicators, parseInt(`${index}.${i + 1}`)) }
            };
          } else return {
            ...getKeys(children),
            serialNo: `${index}.${i + 1}`,
          }
        });
        return childsArray;
      }

      const finalDataArray: OutcomesTableDataTypes[] = outcome.data.map((elem: any, index: number) => {
        return {
          ...getKeys(elem),
          serialNo: index + 1,
          ...("subIndicators" in elem) && { children: createChildren(elem.subIndicators, index + 1) }
        }
      });
      setData(finalDataArray);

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
      <Marquee text="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem voluptates est expedita obcaecati magnam soluta nemo! Dolorem reprehenderit at facilis aperiam error reiciendis, mollitia delectus nobis tempore natus voluptate officiis." />
    </TabContent>
  );
};

export default Outcomes;
