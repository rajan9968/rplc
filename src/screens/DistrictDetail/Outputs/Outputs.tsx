import React, { useEffect, useState } from "react";
import { Button, DatePicker, DatePickerProps } from "antd";
import styles from "./style.module.css";
import CommonTable from "../../../components/tables/CommonTable";
import TabContent from "../../../components/TabContent/TabContent";
import { OutputsTableDataTypes } from "../../../types/table";
import { ColumnsType } from "antd/es/table";
import { RootState, useAppSelector } from "../../../redux/store";
import { ResponseDataType } from "../../../types/reports";
import axios from "axios";
import { GET_INDICATOR_CSV, GET_OUTPUTS } from "../../../utils/endpoints";
import { downloadCSV } from "../../../utils/helpers";
import Marquee from "../../../components/marquee";

const getKeys = (elem: any) => {
  return {
    key: Math.random(),
    indicator: elem.name,
    unit: elem.unit,
    annual_progress: elem.annual_progress,
    total_progress: elem.total_progress,
    total_target: elem.total_target,
    quarter_1: elem.quarter_1,
    quarter_2: elem.quarter_2,
    quarter_3: elem.quarter_3,
    quarter_4: elem.quarter_4,
  }
}


const Outputs = () => {
  const district: any = useAppSelector((state: RootState) => state.district);

  const [outputYear, setOutputYear] = useState<string | number>(() => new Date().getFullYear());
  const [output, setOutput] = useState<ResponseDataType>({
    loading: false,
    data: []
  });

  const [columns] = useState<ColumnsType<OutputsTableDataTypes>>([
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
    },
    {
      title: "Unit",
      dataIndex: "unit",
      key: "unit",
      width: 100,
    },
    {
      title: "Progress",
      children: [
        {
          title: "2022",
          dataIndex: "quarter_1",
          key: "quarter_1",
          width: 100,
        },
        {
          title: "2023",
          dataIndex: "quarter_2",
          key: "quarter_2",
          width: 100,
        },
        {
          title: "2024",
          dataIndex: "quarter_3",
          key: "quarter_3",
          width: 100,
        },
        {
          title: "2025",
          dataIndex: "quarter_4",
          key: "quarter_4",
          width: 100,
        },
        {
          title: "2026",
          dataIndex: "annual_progress",
          key: "annual_progress",
          width: 100,
        },
      ],
    },
    {
      title: "Overall Progress",
      dataIndex: "total_progress",
      key: "total_progress",
    },
    // {
    //   title: "Total KPI's Target",
    //   dataIndex: "total_target",
    //   key: "total_target",
    // },
  ]);
  const [data, setData] = useState<OutputsTableDataTypes[]>()

  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    setOutputYear(dateString);
  };

  const getOutput = async () => {
    setOutput(prev => ({ ...prev, loading: true }));
    const clusterId = district.name === "Chindwara" ? "3" : "2";
    try {
      const { data } = await axios.get(`${GET_OUTPUTS}?clusterId=${clusterId}&types=2`);
      setOutput(prev => ({ ...prev, data: data?.data }));
    } catch (error) {
      throw (error);
    } finally {
      setOutput(prev => ({ ...prev, loading: false }));
    }
  }
  const downloadCsv = async () => {
    const clusterId = district.name === "Chindwara" ? "3" : "2";
    const filename = (district.name === "Chindwara" ? "Chhindwara" : "Western MP") + " Output";
    try {
      const { data } = await axios.get(GET_INDICATOR_CSV + `?clusterId=${clusterId}&types=2`);
      downloadCSV(data, filename);
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getOutput();
  }, []);

  useEffect(() => {
    if (output?.data?.length > 0) {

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

      const finalDataArray: OutputsTableDataTypes[] = output.data.map((elem: any, index: number) => {
        return {
          ...getKeys(elem),
          serialNo: index + 1,
          ...("subIndicators" in elem) && { children: createChildren(elem.subIndicators, index + 1) }
        }
      })
      setData(finalDataArray);
    }
  }, [output]);

  return (
    <TabContent>
      <div className={styles.headerWrapper}>
        {/* <DatePicker
          onChange={onChange} picker="year" /> */}
        <Button shape="round" className={styles.downloadBtn} onClick={downloadCsv} >
          Download
        </Button>
      </div>
      <CommonTable
        columns={columns}
        data={data}
      />
      <Marquee text="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem voluptates est expedita obcaecati magnam soluta nemo! Dolorem reprehenderit at facilis aperiam error reiciendis, mollitia delectus nobis tempore natus voluptate officiis." />
    </TabContent>
  );
};

export default Outputs;
