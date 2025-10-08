"use client";

import React, { useState } from "react";
import { Button, Modal, Tabs, Collapse, message, Typography } from "antd";

const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

export default function Page() {
  const [open, setOpen] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    messageApi.success("Modal closed successfully!");
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      {contextHolder}

      <Title level={2}>Advanced Ant Design Quiz</Title>

      <Button type="primary" onClick={handleOpen}>
        Show Info
      </Button>

      <Modal
        title="Information Modal"
        open={open}
        onOk={handleClose}
        onCancel={handleClose}
        okText="Close"
      >
        <Tabs
          defaultActiveKey="1"
          items={[
            {
              key: "1",
              label: "Details",
              children: (
                <Paragraph>
                  This section contains detailed information about the quiz.
                </Paragraph>
              ),
            },
            {
              key: "2",
              label: "More Info",
              children: (
                <Paragraph>
                  Here you can find additional context and references related to
                  the topic.
                </Paragraph>
              ),
            },
          ]}
        />
      </Modal>

      <div style={{ marginTop: "40px" }}>
        <Collapse accordion>
          <Panel header="Panel 1: Overview" key="1">
            <Paragraph>
              This panel provides a brief overview of the Ant Design components
              used in this exercise.
            </Paragraph>
          </Panel>
          <Panel header="Panel 2: Key Learnings" key="2">
            <Paragraph>
              You’ve learned how to combine Modal, Tabs, Collapse, and Message
              together seamlessly!
            </Paragraph>
          </Panel>
        </Collapse>
      </div>
    </div>
  );
}
