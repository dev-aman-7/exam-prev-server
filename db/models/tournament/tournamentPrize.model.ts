import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../..";
import Tournament from "./tournament.model";

export enum PrizeType {
  WinningPrize = "Winning Prize",
  RunnerUpPrize = "Runner-Up Prize",
  BestBatsman = "Best Batsman",
  BestBowler = "Best Bowler",
  ManOfTheMatch = "Man of the Match",
  ManOfTheSeries = "Man of the Series",
  Other = "Other",
}

interface TournamentPrizeAttributes {
  id: string;
  tournamentId: string;
  type: PrizeType;
  description?: string;
  amount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TournamentPrizeCreationAttributes
  extends Optional<TournamentPrizeAttributes, "id"> {}

class TournamentPrize
  extends Model<TournamentPrizeAttributes, TournamentPrizeCreationAttributes>
  implements TournamentPrizeAttributes
{
  public id!: string;
  public tournamentId!: string;
  public type!: PrizeType;
  public description!: string;
  public amount!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

TournamentPrize.init(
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
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    type: {
      type: DataTypes.ENUM(...Object.values(PrizeType)),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "TournamentPrize",
    tableName: "tournament_prizes",
    timestamps: true,
  }
);

TournamentPrize.belongsTo(Tournament, {
  foreignKey: "tournamentId",
  as: "tournament",
});

export default TournamentPrize;
