import { Card, Tag,  Typography } from "antd";
import { StarFilled } from "@ant-design/icons";
import type { MovieModel } from "../models/movie.model";
import "./MovieCard.scss";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

interface MovieCardProps {
  movie: MovieModel | null;
}

function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();
  if (!movie) {
    return null;
  }

  const languages = movie.language?.filter((language) => language?.trim()) ?? [];
  const posterUrl = movie.posterPath || "https://via.placeholder.com/300x450?text=Movie";
  const ratingValue = movie.rating ?? 0;
  const handleClick = () => {
    navigate(`/single-movie/${movie._id}`)
  }

  return (
    <Card
      className="movie-card"
      hoverable
      onClick={handleClick}
      cover={
        <div className="movie-poster-wrapper">
          <img
            className="movie-poster"
            src={posterUrl}
            alt={movie.title}
          />

          <div className="movie-rating-overlay">
            <StarFilled />
            <span>{ratingValue}/5</span>
          </div>
        </div>
      }
    >
      <div className="movie-info">
        <Title level={4} className="movie-title">
          {movie.title}
        </Title>

        <div className="movie-tags">
          {languages.length > 0 && (
            <Tag color="blue">
              {languages.join(", ")}
            </Tag>
          )}

          {movie.description && <Tag>{movie.description}</Tag>}
        </div>

      </div>
    </Card>
  );
}

export default MovieCard;