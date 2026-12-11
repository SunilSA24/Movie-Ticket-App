import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button, Card, Rate, Tag, Typography } from "antd";
import { CalendarOutlined, ClockCircleOutlined, StarFilled } from "@ant-design/icons";
import type { RootState } from "../redux/store";
import Navbar from "../component/Navbar";
import "./SingleMovieDetails.scss";

const { Title, Paragraph, Text } = Typography;

function SingleMovieDetails() {
  const { id } = useParams<{ id: string }>();
  const movie = useSelector((state: RootState) =>
    state.movies.find((item) => item._id === id)
  );

  if (!movie) {
    return (
      <div className="movie-details-page">
        <Navbar />
        <div className="movie-not-found">Movie not found</div>
      </div>
    );
  }

  const languages = movie.language?.filter((language) => language?.trim()) ?? [];
  const releaseDate = new Date(movie.releaseDate).toLocaleDateString();

  return (
    <div className="movie-details-page">
      <Navbar />

      <section
        className="movie-hero"
        style={{ "--movie-backdrop": `url("${movie.posterPath}")` } as React.CSSProperties}
      >
        <div className="movie-hero-content">
          <Card className="movie-details-poster">
            <img src={movie.posterPath} alt={`${movie.title} poster`} />
          </Card>

          <div className="movie-hero-info">
            <Title className="movie-details-title">{movie.title}</Title>

            {movie.rating !== undefined && (
              <div className="movie-details-rating">
                <StarFilled />
                <Text strong>{movie.rating}/5</Text>
                <Rate
                  className="movie-details-rate"
                  disabled
                  allowHalf
                  value={movie.rating}
                  count={5}
                />
              </div>
            )}

            <div className="movie-details-tags">
              {languages.length > 0 && <Tag>{languages.join(", ")}</Tag>}
              {movie.genre?.trim() && <Tag>{movie.genre}</Tag>}
            </div>

            <div className="movie-details-meta">
              <span>
                <ClockCircleOutlined />
                {movie.duration}
              </span>
              <span>
                <CalendarOutlined />
                {releaseDate}
              </span>
            </div>

            <Button type="primary" size="large" className="book-tickets-button">
              Book tickets
            </Button>
          </div>
        </div>
      </section>

      {movie.description && (
        <section className="movie-about">
          <Title level={2}>About the movie</Title>
          <Paragraph>{movie.description}</Paragraph>
        </section>
      )}
    </div>
  );
}

export default SingleMovieDetails;