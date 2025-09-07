import { DataTypes, Model, Optional } from "sequelize";
import bcrypt from "bcryptjs";
import sequelize from "../..";
import { CricketerRole } from "../../../src/enum";
import User from "../auth/user.model";

export enum AgeCategory {
  U19 = "U-19",
  Above35 = "Above 35+",
  AllAge = "All age",
}

interface PlayerAttributes {
  id: string;
  userId: string;
  cricketerRole?: CricketerRole;
  biography?: string;
  ageCategory: AgeCategory;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// Define optional attributes when creating a user
export interface PlayerCreationAttributes
  extends Optional<PlayerAttributes, "id"> {}

// Define the Player class extending Sequelize's Model
class Player
  extends Model<PlayerAttributes, PlayerCreationAttributes>
  implements PlayerAttributes
{
  public id!: string;
  public userId!: string;
  public cricketerRole!: CricketerRole;
  public biography!: string;
  public ageCategory!: AgeCategory;
  public isActive!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

// Initialize the Player model
Player.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    cricketerRole: {
      type: DataTypes.ENUM(...Object.values(CricketerRole)),
      allowNull: true,
    },
    biography: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ageCategory: {
      type: DataTypes.ENUM(...Object.values(AgeCategory)),
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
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
    modelName: "Player",
    tableName: "players",
    timestamps: true,
  }
);

// Define Associations
Player.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasOne(Player, { foreignKey: "userId", as: "player" });

export default Player;
