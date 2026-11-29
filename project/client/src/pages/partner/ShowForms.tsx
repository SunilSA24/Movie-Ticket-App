import { useEffect, useState } from "react";
import { Button, Col, Form, Input, InputNumber, message, Modal, Row, Select } from "antd";
import { getAllMovies } from "../../apiCalls/movieCalls";
import type { MovieModel } from "../../models/movie.model";
import type { ShowCreatePayload } from "../../models/show.model";



interface ShowFormsProps {
    isModalOpen: boolean;
    setModalOpen: (isOpen: boolean) => void;
    onSubmit: (values: ShowCreatePayload) => Promise<void>;
}

function ShowForms({ isModalOpen, setModalOpen, onSubmit }: ShowFormsProps) {
    const [form] = Form.useForm<ShowCreatePayload>();
    const [movies, setMovies] = useState<MovieModel[]>([]);
    const today = new Date();
    const minimumShowDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    useEffect(() => {
        (async () => {
            try {
                const response = await getAllMovies();
                if (!Array.isArray(response.data)) {
                    message.error("Unable to load movies.");
                    return;
                }
                setMovies(response.data);
            } catch {
                message.error("Unable to load movies.");
            }
        })();


    }, []);

    const handleCancel = () => {
        form.resetFields();
        setModalOpen(false);
    };

    const handleSubmit = async (values: ShowCreatePayload) => {
        await onSubmit(values);
        form.resetFields();
    };

    return (
        <Modal
            title="Add Show"
            width={700}
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null}
        >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
                <Row gutter={{ xs: 6, sm: 10, md: 12, lg: 16 }}>
                    <Col span={24}>
                        <Form.Item
                            label="Show Name"
                            name="name"
                            rules={[{ required: true, message: "Show name is required!" }]}
                        >
                            <Input placeholder="Enter show name" />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Show Date"
                            name="date"
                            rules={[{ required: true, message: "Show date is required!" }]}
                        >
                            <Input type="date" min={minimumShowDate} />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Show Time"
                            name="time"
                            rules={[{ required: true, message: "Show time is required!" }]}
                        >
                            <Input type="time" />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Select Movie"
                            name="movie"
                            rules={[{ required: true, message: "Movie is required!" }]}
                        >
                            <Select
                                placeholder="Select a movie"
                                options={movies.map((movie) => ({
                                    key: movie._id,
                                    value: movie._id,
                                    label: movie.title,
                                }))}
                                showSearch
                            />
                        </Form.Item>
                    </Col>


                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Total Seats"
                            name="totalSeats"
                            rules={[{ required: true, message: "Total seats are required!" }]}
                        >
                            <InputNumber min={1} precision={0} style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Ticket Price"
                            name="ticketPrice"
                            rules={[{ required: true, message: "Ticket price is required!" }]}
                        >
                            <InputNumber min={0} precision={2} style={{ width: "100%" }} />
                        </Form.Item>
                    </Col>

                </Row>

                <Form.Item className="mb-0">
                    <Button block type="primary" htmlType="submit">
                        Add Show
                    </Button>
                    <Button block className="mt-3" onClick={handleCancel}>
                        Cancel
                    </Button>
                </Form.Item>
            </Form>
        </Modal>
    );
}

export default ShowForms;
