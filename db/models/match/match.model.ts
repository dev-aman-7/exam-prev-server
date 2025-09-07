import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../..";
import Tournament from "../tournament/tournament.model";
import Team from "../player/team.model";

export interface MatchAttributes {
  id: string;
  tournamentId: string;
  teamAId: string;
  teamBId: string;
  matchDate: Date;
  venue: string;
  overs: number;
  status: "upcoming" | "ongoing" | "completed";
  winnerId?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type MatchCreationAttributes = Optional<
  MatchAttributes,
  "id" | "winnerId" | "createdAt" | "updatedAt"
>;

class Match
  extends Model<MatchAttributes, MatchCreationAttributes>
  implements MatchAttributes
{
  public id!: string;
  public tournamentId!: string;
  public teamAId!: string;
  public teamBId!: string;
  public matchDate!: Date;
  public venue!: string;
  public overs!: number;
  public status!: "upcoming" | "ongoing" | "completed";
  public winnerId?: string | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Match.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    tournamentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Tournament,
        key: "id",
      },
    },
    teamAId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Team,
        key: "id",
      },
    },
    teamBId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Team,
        key: "id",
      },
    },
    matchDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    venue: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    overs: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("upcoming", "ongoing", "completed"),
      allowNull: false,
      defaultValue: "upcoming",
    },
    winnerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: Team,
        key: "id",
      },
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "matches",
    timestamps: true,
  }
);

Match.belongsTo(Tournament, { foreignKey: "tournamentId" });
Match.belongsTo(Team, { as: "TeamA", foreignKey: "teamAId" });
Match.belongsTo(Team, { as: "TeamB", foreignKey: "teamBId" });
Match.belongsTo(Team, { as: "Winner", foreignKey: "winnerId" });

export default Match;
