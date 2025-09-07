import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../..";
import Team from "../player/team.model";
import Tournament from "./tournament.model";

export enum PaymentStatus {
  PENDING = "Pending",
  COMPLETED = "Completed",
  FAILED = "Failed",
}

interface TournamentRegistrationAttributes {
  id: string;
  tournamentId: string;
  teamId: string;
  paymentStatus: string;
  paymentId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TournamentRegistrationCreationAttributes
  extends Optional<TournamentRegistrationAttributes, "id"> {}

class TournamentRegistration
  extends Model<
    TournamentRegistrationAttributes,
    TournamentRegistrationCreationAttributes
  >
  implements TournamentRegistrationAttributes
{
  public id!: string;
  public tournamentId!: string;
  public teamId!: string;
  public paymentStatus!: string;
  public paymentId!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

TournamentRegistration.init(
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
    teamId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Team,
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    paymentStatus: {
      type: DataTypes.ENUM(...Object.values(PaymentStatus)),
      allowNull: false,
    },
    paymentId: {
      type: DataTypes.STRING,
      allowNull: true,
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
    modelName: "TournamentRegistration",
    tableName: "tournament_registrations",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["tournamentId", "teamId"],
        name: "unique_registration",
      },
    ],
  }
);

TournamentRegistration.belongsTo(Tournament, {
  foreignKey: "tournamentId",
  as: "tournament",
});
TournamentRegistration.belongsTo(Team, { foreignKey: "teamId", as: "team" });

export default TournamentRegistration;
