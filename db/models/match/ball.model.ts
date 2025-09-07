import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../..";
import Player from "../player/player.model";
import Match from "./match.model";

interface BallAttributes {
  id: string;
  matchId: string;
  overNumber: number;
  ballNumber: number;
  bowlerId: string;
  batsmanId: string;
  runs: number;
  extraType?: "wide" | "no-ball" | "bye" | "leg-bye" | null;
  dismissalType?: "bowled" | "caught" | "lbw" | "run-out" | "stumped" | null;
  fielderId?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

type BallCreationAttributes = Optional<
  BallAttributes,
  "id" | "extraType" | "dismissalType" | "fielderId" | "createdAt" | "updatedAt"
>;

class Ball
  extends Model<BallAttributes, BallCreationAttributes>
  implements BallAttributes
{
  public id!: string;
  public matchId!: string;
  public overNumber!: number;
  public ballNumber!: number;
  public bowlerId!: string;
  public batsmanId!: string;
  public runs!: number;
  public extraType?: "wide" | "no-ball" | "bye" | "leg-bye" | null;
  public dismissalType?:
    | "bowled"
    | "caught"
    | "lbw"
    | "run-out"
    | "stumped"
    | null;
  public fielderId?: string | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Ball.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    matchId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Match,
        key: "id",
      },
    },
    overNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ballNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    bowlerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Player,
        key: "id",
      },
    },
    batsmanId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Player,
        key: "id",
      },
    },
    runs: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    extraType: {
      type: DataTypes.ENUM("wide", "no-ball", "bye", "leg-bye"),
      allowNull: true,
    },
    dismissalType: {
      type: DataTypes.ENUM("bowled", "caught", "lbw", "run-out", "stumped"),
      allowNull: true,
    },
    fielderId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: Player,
        key: "id",
      },
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "balls",
    timestamps: true,
  }
);

Ball.belongsTo(Match, { foreignKey: "matchId" });
Ball.belongsTo(Player, { as: "Bowler", foreignKey: "bowlerId" });
Ball.belongsTo(Player, { as: "Batsman", foreignKey: "batsmanId" });
Ball.belongsTo(Player, { as: "Fielder", foreignKey: "fielderId" });

export default Ball;
