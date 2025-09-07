import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../..";

export enum MatchFormat {
  T20 = "T20",
  OneDay = "One-Day",
  Test = "Test",
  Others = "Others",
}

export enum TournamentStatus {
  Upcoming = "upcoming",
  Ongoing = "ongoing",
  Completed = "completed",
  Cancelled = "cancelled",
}

interface TournamentAttributes {
  id: string;
  name: string;
  organizer: string;
  orgDetails?: string;
  matchFormat: MatchFormat;
  noOfOvers?: number;
  location: string;
  startDate: Date;
  endDate: Date;
  lastDateForFormSubmit?: Date;
  status: TournamentStatus;
  entryFees: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TournamentCreationAttributes
  extends Optional<TournamentAttributes, "id"> {}

class Tournament
  extends Model<TournamentAttributes, TournamentCreationAttributes>
  implements TournamentAttributes
{
  public id!: string;
  public name!: string;
  public organizer!: string;
  public orgDetails!: string;
  public matchFormat!: MatchFormat;
  public noOfOvers!: number;
  public location!: string;
  public startDate!: Date;
  public endDate!: Date;
  public lastDateForFormSubmit!: Date;
  public status!: TournamentStatus;
  public entryFees!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Tournament.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    organizer: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "organizers",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    orgDetails: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    matchFormat: {
      type: DataTypes.ENUM(...Object.values(MatchFormat)),
      allowNull: false,
    },
    noOfOvers: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    location: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    lastDateForFormSubmit: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(TournamentStatus)),
      allowNull: false,
    },
    entryFees: {
      type: DataTypes.DECIMAL,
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
    modelName: "Tournament",
    tableName: "tournaments",
    timestamps: true,
  }
);

export default Tournament;
