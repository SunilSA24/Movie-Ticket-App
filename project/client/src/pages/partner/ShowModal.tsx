import { useEffect, useState } from "react";
import { Button, message, Modal, Table } from "antd";
import type { ShowCreatePayload, ShowRecord } from "../../models/show.model";
import ShowForms from "./ShowForms";
import { addShow, getAllShows } from "../../apiCalls/showCalls";
import moment from "moment";
import type { Theatre } from "../../models/theatre.model";


interface ShoModalProps {
    isShowModalOpen: boolean;
    setShowModal: (isOpen: boolean) => void;
    selectedTheatre: Theatre;
    setSelectedTheatre: (data: Theatre) => void;
}

function ShowModal({ isShowModalOpen, setShowModal, selectedTheatre, setSelectedTheatre }: ShoModalProps) {
    const [isAddShowModalOpen, setAddShowModalOpen] = useState(false);
    const [shows, setShows] = useState<ShowRecord[]>([]);
    const [loading, setLoading] = useState(false);

    console.log(selectedTheatre);

    const loadShows = async () => {
        setLoading(true);
        try {
            const response = await getAllShows();
            if (!response.success) {
                message.error(response.message || "Could not load shows.");
                return;
            }
            setShows(response.data);
        } catch {
            message.error("Could not load shows.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isShowModalOpen) {
            void loadShows();
        }
    }, [isShowModalOpen]);

    const handleCancel = () => {
        setShowModal(false);
    }

    const showModalColumn = [
        {
            title: 'Show Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Show Date',
            dataIndex: 'date',
            key: 'date',
            render: (date: Date) => {
                return moment(date).format('DD-MM-YYYY')
            }
        },
        {
            title: 'Show Time',
            dataIndex: 'time',
            key: 'time',
        },
        {
            title: 'Movie',
            key: 'movie',
            render: (_value: unknown, record: ShowRecord) =>
                typeof record.movie === "string" ? record.movie : record.movie?.title,
        },
        {
            title: 'Theatre',
            key: 'theatre',
            render: (_value: unknown, record: ShowRecord) =>
                typeof record.theatre === "string" ? record.theatre : record.theatre?.name
        },
        {
            title: 'Total Seats',
            dataIndex: 'totalSeats',
            key: 'totalSeats',
        },
        {
            title: 'Ticket Price',
            dataIndex: 'ticketPrice',
            key: 'ticketPrice',
        },
        // {
        //     title: 'Available Seats',
        //     key: 'availableSeats',
        //     render: (_value: unknown, record: ShowRecord) =>
        //         record.totalSeats - record.bookedSeats.length,
        // },
    ]

    const handleSubmit = async (values: ShowCreatePayload) => {
        try {
            const res = await addShow({...values, theatre:selectedTheatre._id});
            if (!res.success) {
                message.error(res.message || "Could not add the show.");
                return;
            }
            message.success(res.message);
            await loadShows();
            setAddShowModalOpen(false);
        } catch {
            message.error("Could not add the show.");
        }
    }

    return (
        <>
            <Modal width={1200}
                open={isShowModalOpen}
                onCancel={handleCancel}
                footer={null}>

                <div className="d-flex justify-content-end me-4 mb-3">
                    <Button type="primary" onClick={() => setAddShowModalOpen(true)}>
                        Add Show
                    </Button>
                </div>
                <Table
                    rowKey="_id"
                    columns={showModalColumn}
                    dataSource={shows}
                    loading={loading}
                />
            </Modal>
            <ShowForms
                isModalOpen={isAddShowModalOpen}
                setModalOpen={setAddShowModalOpen}
                onSubmit={handleSubmit}
            />
        </>
    )
}


export default ShowModal